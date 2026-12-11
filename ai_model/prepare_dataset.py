from pathlib import Path
import hashlib
import csv
from collections import Counter

base = Path(__file__).parent
dataset = base / "dataset"

groups = {}

for file in sorted(dataset.rglob("*")):
    if not file.is_file():
        continue

    if file.suffix.lower() not in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
        continue

    parts = file.relative_to(dataset).parts
    crop = parts[0]

    if crop not in ["rice", "potato", "tomato"]:
        continue

    if crop == "rice" and file.name.lower().startswith("aug_"):
        continue

    label = file.parent.name

    if crop == "rice":
        label = "Rice___" + label.replace(" ", "_")

    source = parts[2] if crop == "tomato" else "unsplit"

    image_hash = hashlib.sha256(file.read_bytes()).hexdigest()

    row = [file.relative_to(base).as_posix(), crop, label, source]

    groups.setdefault(image_hash, []).append(row)

counts = Counter()
conflicts = 0
duplicates = 0

with open(base / "clean_dataset.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["image_path", "crop", "label", "source_split"])

    for rows in groups.values():
        labels = {row[2] for row in rows}

        if len(labels) > 1:
            conflicts += len(rows)
            continue

        rows.sort(key=lambda row: row[3] != "val")
        writer.writerow(rows[0])

        counts[rows[0][2]] += 1
        duplicates += len(rows) - 1

for label, count in sorted(counts.items()):
    print(label, ":", count)

print("\nTotal Usable Images:", sum(counts.values()))
print("Total Classes:", len(counts))
print("Duplicates Excluded:", duplicates)
print("Conflicting Images Excluded:", conflicts)
print("Clean Dataset CSV Created Successfully")