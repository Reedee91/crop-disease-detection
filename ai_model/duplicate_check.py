from pathlib import Path
import hashlib

dataset = Path(__file__).parent / "dataset"

seen = {}
duplicates = 0
total = 0

for file in dataset.rglob("*"):
    if file.is_file() and file.suffix.lower() in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:

        image_hash = hashlib.sha256(file.read_bytes()).hexdigest()

        if image_hash in seen:
            duplicates += 1
            print("Duplicate:", file.relative_to(dataset))
            print("Matches:", seen[image_hash].relative_to(dataset))
        else:
            seen[image_hash] = file

        total += 1

        if total % 1000 == 0:
            print("Processed:", total, flush=True)

print("\nTotal Images:", total)
print("Unique Images:", len(seen))
print("Duplicate Images:", duplicates)