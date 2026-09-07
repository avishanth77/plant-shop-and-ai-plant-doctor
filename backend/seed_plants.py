import os
import sys
import django
from decimal import Decimal
from pathlib import Path

# Setup Django environment
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
django.setup()

from django.core.files import File
from shop.models import PlantProduct

BASE_DIR = Path(__file__).resolve().parent
WORKSPACE_DIR = BASE_DIR.parent
IMAGES_DIR = WORKSPACE_DIR / "images"

print(f"Images source dir: {IMAGES_DIR} (exists: {IMAGES_DIR.exists()})")

PLANTS_DATA = [
    {
        "name": "Monstera Deliciosa",
        "common_name": "Swiss Cheese Plant",
        "price": Decimal("45.00"),
        "stock": 18,
        "size": "Large",
        "light_requirement": "Bright Light",
        "feature": "Air Purifying",
        "primary_tag": "Air Purifying",
        "image_file": "itm1.png",
    },
    {
        "name": "Sansevieria Trifasciata",
        "common_name": "Snake Plant",
        "price": Decimal("32.00"),
        "stock": 25,
        "size": "Medium",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Beginner Friendly",
        "image_file": "itm2.png",
    },
    {
        "name": "Ficus Lyrata",
        "common_name": "Fiddle Leaf Fig",
        "price": Decimal("59.00"),
        "stock": 12,
        "size": "Large",
        "light_requirement": "Bright Light",
        "feature": "Air Purifying",
        "primary_tag": "Bright Light",
        "image_file": "itm3.png",
    },
    {
        "name": "Calathea Orbifolia",
        "common_name": "Striped Prayer Plant",
        "price": Decimal("38.00"),
        "stock": 14,
        "size": "Medium",
        "light_requirement": "Low Light",
        "feature": "Pet Friendly",
        "primary_tag": "Pet Friendly",
        "image_file": "itm4.png",
    },
    {
        "name": "Chlorophytum Comosum",
        "common_name": "Spider Plant",
        "price": Decimal("22.00"),
        "stock": 28,
        "size": "Small",
        "light_requirement": "Bright Light",
        "feature": "Pet Friendly",
        "primary_tag": "Pet Friendly",
        "image_file": "itm5.png",
    },
    {
        "name": "Spathiphyllum Wallisii",
        "common_name": "Peace Lily",
        "price": Decimal("29.00"),
        "stock": 20,
        "size": "Medium",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Low Light",
        "image_file": "itm6.png",
    },
    {
        "name": "Zamioculcas Zamiifolia",
        "common_name": "ZZ Plant",
        "price": Decimal("35.00"),
        "stock": 22,
        "size": "Medium",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Beginner Friendly",
        "image_file": "pc1.png",
    },
    {
        "name": "Peperomia Obtusifolia",
        "common_name": "Baby Rubber Plant",
        "price": Decimal("24.00"),
        "stock": 19,
        "size": "Small",
        "light_requirement": "Bright Light",
        "feature": "Pet Friendly",
        "primary_tag": "Pet Friendly",
        "image_file": "pc2.png",
    },
    {
        "name": "Philodendron Birkin",
        "common_name": "White Wave Philodendron",
        "price": Decimal("42.00"),
        "stock": 15,
        "size": "Small",
        "light_requirement": "Bright Light",
        "feature": "Air Purifying",
        "primary_tag": "Bright Light",
        "image_file": "pc3.png",
    },
    {
        "name": "Maranta Leuconeura",
        "common_name": "Red Herringbone Prayer Plant",
        "price": Decimal("27.00"),
        "stock": 16,
        "size": "Small",
        "light_requirement": "Low Light",
        "feature": "Pet Friendly",
        "primary_tag": "Pet Friendly",
        "image_file": "pc4.png",
    },
    {
        "name": "Aglaonema Silver Bay",
        "common_name": "Chinese Evergreen",
        "price": Decimal("39.00"),
        "stock": 11,
        "size": "Medium",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Low Light",
        "image_file": "pc5.png",
    },
    {
        "name": "Epipremnum Aureum Neon",
        "common_name": "Neon Pothos",
        "price": Decimal("25.00"),
        "stock": 30,
        "size": "Small",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Beginner Friendly",
        "image_file": "pp1.png",
    },
    {
        "name": "Monstera Adansonii",
        "common_name": "Swiss Cheese Vine",
        "price": Decimal("34.00"),
        "stock": 17,
        "size": "Medium",
        "light_requirement": "Bright Light",
        "feature": "Air Purifying",
        "primary_tag": "Bright Light",
        "image_file": "pp2.png",
    },
    {
        "name": "Dracaena Trifasciata Laurentii",
        "common_name": "Variegated Snake Plant",
        "price": Decimal("44.00"),
        "stock": 13,
        "size": "Large",
        "light_requirement": "Low Light",
        "feature": "Air Purifying",
        "primary_tag": "Beginner Friendly",
        "image_file": "pp3.png",
    },
    {
        "name": "Alocasia Amazonica Polly",
        "common_name": "African Mask Plant",
        "price": Decimal("48.00"),
        "stock": 10,
        "size": "Medium",
        "light_requirement": "Bright Light",
        "feature": "Air Purifying",
        "primary_tag": "Bright Light",
        "image_file": "hp1.png",
    },
]

created_count = 0
updated_count = 0

for item in PLANTS_DATA:
    img_name = item["image_file"]
    img_path = IMAGES_DIR / img_name

    plant, created = PlantProduct.objects.get_or_create(
        name=item["name"],
        defaults={
            "common_name": item["common_name"],
            "price": item["price"],
            "stock": item["stock"],
            "size": item["size"],
            "light_requirement": item["light_requirement"],
            "feature": item["feature"],
            "primary_tag": item["primary_tag"],
        }
    )

    if not created:
        plant.common_name = item["common_name"]
        plant.price = item["price"]
        plant.stock = item["stock"]
        plant.size = item["size"]
        plant.light_requirement = item["light_requirement"]
        plant.feature = item["feature"]
        plant.primary_tag = item["primary_tag"]
        updated_count += 1
    else:
        created_count += 1

    if img_path.exists():
        with open(img_path, "rb") as f:
            plant.image.save(img_name, File(f), save=True)
    else:
        print(f"Warning: Image {img_path} not found!")
        plant.save()

    print(f"[{'CREATED' if created else 'UPDATED'}] {plant.name} - ${plant.price} (Stock: {plant.stock}, Image: {plant.image.name})")

print(f"\nDone! Created: {created_count}, Updated: {updated_count}. Total plants in database: {PlantProduct.objects.count()}")
