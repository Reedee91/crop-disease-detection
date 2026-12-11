from pathlib import Path
import random
import shutil

base = Path(__file__).parent

source = base / "dataset" / "leaf_validation" / "leaves_healthy_or_diseased"
destination = base / "dataset" / "leaf_detection" / "leaf"

destination.mkdir(parents=True, exist_ok=True)

random.seed(42)

for category in ["healthy", "diseased"]:
    images = [
        p for p in (source / category).rglob("*")
        if p.suffix.lower() in [".jpg", ".jpeg", ".png"]
    ]

    selected = random.sample(images, min(1000, len(images)))

    for i, image in enumerate(selected):
        name = f"{category}_{i}{image.suffix}"
        shutil.copy2(image, destination / name)

    print(category, "Images Copied:", len(selected))

print("Total Leaf Images:", len(list(destination.iterdir())))
print("Leaf Dataset Preparation Completed")