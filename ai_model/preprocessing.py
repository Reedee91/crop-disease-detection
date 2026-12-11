from pathlib import Path
from PIL import Image

dataset = Path(__file__).parent / "dataset"

valid = 0
invalid = 0

for file in dataset.rglob("*"):
    if file.suffix.lower() in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
        try:
            with Image.open(file) as img:
                img.verify()

            with Image.open(file) as img:
                img.load()

            valid += 1

        except Exception:
            print("Corrupted:", file)
            invalid += 1

print("\nValid Images:", valid)
print("Corrupted Images:", invalid)
print("Total Images:", valid + invalid)