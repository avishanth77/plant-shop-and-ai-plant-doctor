from django.urls import path
from . import views

urlpatterns = [
    path('api/cart/', views.cart_detail, name='cart-detail'),
    path('api/cart/add/', views.cart_add_item, name='cart-add'),
    path('api/cart/item/<int:item_id>/', views.cart_update_item, name='cart-update'),
    path('api/cart/item/<int:item_id>/remove/', views.cart_remove_item, name='cart-remove'),
    path('api/orders/', views.order_list, name='order-list'),
    path('api/orders/create/', views.create_order_from_cart, name='order-create'),
    path('api/orders/<int:order_id>/', views.order_detail, name='order-detail'),
    path('api/create-payment-intent/', views.create_payment_intent, name='create-payment-intent'),
    path('api/confirm-payment/', views.confirm_payment, name='confirm-payment'),
    path('api/admin/orders/', views.admin_orders_list, name='admin-orders-list'),
    path('api/admin/orders/<int:order_id>/status/', views.admin_update_order_status, name='admin-order-status'),
    path('api/admin/stats/', views.admin_store_stats, name='admin-store-stats'),
]
