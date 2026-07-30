from decimal import Decimal
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.db import IntegrityError
from django.shortcuts import get_object_or_404

from .models import Cart, CartItem, Order, OrderItem
from .serializers import (
    CartSerializer, CartItemSerializer,
    OrderSerializer, OrderCreateSerializer
)
from shop.models import PlantProduct


def get_or_create_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cart_detail(request):
    cart = get_or_create_cart(request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cart_add_item(request):
    cart = get_or_create_cart(request.user)
    product_id = request.data.get('product_id')
    quantity = request.data.get('quantity', 1)

    if not product_id:
        return Response(
            {'error': 'product_id is required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    product = get_object_or_404(PlantProduct, id=product_id)

    try:
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            defaults={'quantity': quantity}
        )
        if not created:
            cart_item.quantity += int(quantity)
            cart_item.save()
    except IntegrityError:
        return Response(
            {'error': 'Item already in cart'},
            status=status.HTTP_409_CONFLICT
        )

    serializer = CartSerializer(cart)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def cart_update_item(request, item_id):
    cart = get_or_create_cart(request.user)
    cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
    quantity = request.data.get('quantity')

    if quantity is None or int(quantity) < 1:
        return Response(
            {'error': 'quantity must be at least 1'},
            status=status.HTTP_400_BAD_REQUEST
        )

    cart_item.quantity = int(quantity)
    cart_item.save()

    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def cart_remove_item(request, item_id):
    cart = get_or_create_cart(request.user)
    cart_item = get_object_or_404(CartItem, id=item_id, cart=cart)
    cart_item.delete()

    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order_from_cart(request):
    cart = get_or_create_cart(request.user)
    cart_items = cart.items.all()

    if not cart_items.exists():
        return Response(
            {'error': 'Cart is empty'},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = OrderCreateSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    payment_method = serializer.validated_data.get('payment_method', 'cod')

    subtotal = sum(item.subtotal for item in cart_items)
    shipping = Decimal('49') if subtotal < 500 else Decimal('0')
    tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
    total = subtotal + shipping + tax

    order = Order.objects.create(
        user=request.user,
        subtotal=subtotal,
        shipping=shipping,
        tax=tax,
        total=total,
        payment_method=payment_method,
        shipping_address=serializer.validated_data['shipping_address'],
        status='confirmed' if payment_method == 'cod' else 'pending'
    )

    for cart_item in cart_items:
        OrderItem.objects.create(
            order=order,
            product=cart_item.product,
            product_name=cart_item.product.name,
            product_price=cart_item.product.price,
            quantity=cart_item.quantity
        )

    cart.items.all().delete()

    return Response(
        OrderSerializer(order).data,
        status=status.HTTP_201_CREATED
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_list(request):
    orders = Order.objects.filter(user=request.user)
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_detail(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    serializer = OrderSerializer(order)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_payment_intent(request):
    cart = get_or_create_cart(request.user)
    cart_items = cart.items.all()

    if not cart_items.exists():
        return Response(
            {'error': 'Cart is empty'},
            status=status.HTTP_400_BAD_REQUEST
        )

    subtotal = sum(item.subtotal for item in cart_items)
    shipping = Decimal('49') if subtotal < 500 else Decimal('0')
    tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
    total = int((subtotal + shipping + tax) * 100)

    try:
        import stripe
        from django.conf import settings
        stripe.api_key = settings.STRIPE_SECRET_KEY

        intent = stripe.PaymentIntent.create(
            amount=total,
            currency='inr',
            metadata={
                'user_id': request.user.id,
                'username': request.user.username,
            }
        )

        return Response({
            'clientSecret': intent.client_secret,
            'paymentIntentId': intent.id,
            'amount': total,
            'subtotal': subtotal,
            'shipping': shipping,
            'tax': tax,
        })
    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def confirm_payment(request):
    payment_intent_id = request.data.get('payment_intent_id')
    shipping_address = request.data.get('shipping_address')

    if not payment_intent_id:
        return Response(
            {'error': 'payment_intent_id is required'},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        import stripe
        from django.conf import settings
        stripe.api_key = settings.STRIPE_SECRET_KEY

        intent = stripe.PaymentIntent.retrieve(payment_intent_id)

        if intent.status != 'succeeded':
            return Response(
                {'error': 'Payment not completed'},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart = get_or_create_cart(request.user)
        cart_items = cart.items.all()

        if not cart_items.exists():
            return Response(
                {'error': 'Cart is empty'},
                status=status.HTTP_400_BAD_REQUEST
            )

        subtotal = sum(item.subtotal for item in cart_items)
        shipping = Decimal('49') if subtotal < 500 else Decimal('0')
        tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
        total = subtotal + shipping + tax

        order = Order.objects.create(
            user=request.user,
            subtotal=subtotal,
            shipping=shipping,
            tax=tax,
            total=total,
            payment_method='card',
            shipping_address=shipping_address,
            status='confirmed',
            payment_intent_id=payment_intent_id
        )

        for cart_item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                product_name=cart_item.product.name,
                product_price=cart_item.product.price,
                quantity=cart_item.quantity
            )

        cart.items.all().delete()

        return Response(
            OrderSerializer(order).data,
            status=status.HTTP_201_CREATED
        )

    except Exception as e:
        return Response(
            {'error': str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
