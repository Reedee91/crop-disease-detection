from pathlib import Path
import random
import shutil
import xml.etree.ElementTree as ET

base = Path(__file__).parent

source = base / "dataset" / "pascal_voc" / "VOC2012"

annotations = source / "Annotations"
images = source / "JPEGImages"

destination = base / "dataset" / "leaf_detection" / "non_leaf"
destination.mkdir(parents=True, exist_ok=True)

if not annotations.is_dir() or not images.is_dir():
    raise FileNotFoundError("Dataset folders not found")

selected = []

for file in sorted(annotations.glob("*.xml")):
    tree = ET.parse(file)

    objects = [
        obj.findtext("name")
        for obj in tree.findall("object")
    ]

    if objects and "pottedplant" not in objects:
        image = images / (file.stem + ".jpg")

        if image.exists():
            selected.append(image)

print("Available Non-leaf Candidates:", len(selected))

random.seed(42)

selected = random.sample(
    selected, min(2000, len(selected))
)

for i, image in enumerate(selected):
    shutil.copy2(
        image, destination / f"non_leaf_{i}.jpg"
    )

print("Total Non-leaf Images:", len(selected))
print("Non-leaf Dataset Preparation Completed")