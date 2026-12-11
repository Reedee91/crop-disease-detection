from pathlib import Path
import hashlib
import csv

base = Path(__file__).parent
dataset = base / "dataset"

seen = {}
duplicates = 0
total = 0

with open(base / "duplicate_report.csv", "w", newline="", encoding="utf-8") as report:
    writer = csv.writer(report)
    writer.writerow(["Original Image", "Duplicate Image"])

    for file in sorted(dataset.rglob("*")):
        if file.is_file() and file.suffix.lower() in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
            image_hash = hashlib.sha256(file.read_bytes()).hexdigest()

            if image_hash in seen:
                writer.writerow([
                    seen[image_hash].relative_to(dataset),
                    file.relative_to(dataset)
                ])
                duplicates += 1
            else:
                seen[image_hash] = file

            total += 1

            if total % 1000 == 0:
                print("Processed:", total, flush=True)

print("\nTotal Images:", total)
print("Duplicate Images:", duplicates)
print("Duplicate Report Created Successfully")