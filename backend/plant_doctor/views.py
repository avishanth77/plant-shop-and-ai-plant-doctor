import logging
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status
from .services import analyze_plant_image, chat_with_plant_doctor

logger = logging.getLogger(__name__)

MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB
ALLOWED_CONTENT_TYPES = {'image/jpeg', 'image/png', 'image/webp', 'image/jpg'}


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def analyze_plant_image_view(request):
    """
    POST /api/plant-doctor/analyze/
    Accepts a multipart/form-data upload containing an 'image' file.
    Returns AI vision analysis with confidence tiers, symptoms, and treatment instructions.
    """
    if 'image' not in request.FILES:
        return Response(
            {"error": "No image file provided. Please upload a plant leaf photo."},
            status=status.HTTP_400_BAD_REQUEST
        )

    image_file = request.FILES['image']

    # Validate file size
    if image_file.size > MAX_FILE_SIZE_BYTES:
        return Response(
            {"error": "File size exceeds 10MB limit. Please upload a smaller image."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Validate content type if available
    content_type = getattr(image_file, 'content_type', '').lower()
    if content_type and content_type not in ALLOWED_CONTENT_TYPES:
        return Response(
            {"error": "Invalid file type. Please upload a JPEG, PNG, or WebP image."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        result = analyze_plant_image(image_file)
        return Response(result, status=status.HTTP_200_OK)
    except ValueError as ve:
        logger.warning(f"Validation error in plant analysis: {ve}")
        return Response({"error": str(ve)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        logger.error(f"Error during plant disease analysis: {e}", exc_info=True)
        return Response(
            {"error": f"Failed to complete plant analysis: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
def plant_doctor_chat_view(request):
    """
    POST /api/plant-doctor/chat/
    Accepts JSON:
    {
        "message": "User's question",
        "history": [ {"role": "user", "text": "..."}, {"role": "model", "text": "..."} ],
        "diagnosis_context": { ... }
    }
    Returns:
    {
        "reply": "AI Botanist response"
    }
    """
    message = request.data.get('message', '').strip()
    if not message:
        return Response(
            {"error": "Please provide a message."},
            status=status.HTTP_400_BAD_REQUEST
        )

    history = request.data.get('history', [])
    diagnosis_context = request.data.get('diagnosis_context', None)

    if not isinstance(history, list):
        history = []

    try:
        reply = chat_with_plant_doctor(
            message=message,
            history=history,
            diagnosis_context=diagnosis_context
        )
        return Response({"reply": reply}, status=status.HTTP_200_OK)
    except ValueError as ve:
        logger.warning(f"Validation error in plant chat: {ve}")
        return Response({"error": str(ve)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        logger.error(f"Error in plant doctor chat: {e}", exc_info=True)
        return Response(
            {"error": "Dr. Flora is temporarily unavailable. Please try again in a few moments."},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

