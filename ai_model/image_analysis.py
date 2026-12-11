from pathlib import Path
from PIL import Image
from collections import Counter

dataset = Path(__file__).parent / "dataset"

sizes = Counter()
modes = Counter()
total = 0

for file in dataset.rglob("*"):
    if file.is_file() and file.suffix.lower() in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
        with Image.open(file) as img:
            sizes[img.size] += 1
            modes[img.mode] += 1

        total += 1

        if total % 1000 == 0:
            print("Processed:", total, flush=True)

print("\nMost Common Image Sizes:")
for size, count in sizes.most_common(10):
    print(size, ":", count)

print("\nColor Formats:")
for mode, count in modes.items():
    print(mode, ":", count)

print("\nTotal Images:", total)