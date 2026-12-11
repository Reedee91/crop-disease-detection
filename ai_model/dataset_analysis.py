from pathlib import Path

dataset = Path(__file__).parent / "dataset"
total = 0

for folder in sorted(dataset.rglob("*")):
    if folder.is_dir():
        images = [
            f for f in folder.iterdir()
            if f.is_file() and f.suffix.lower() in
            [".jpg", ".jpeg", ".png", ".bmp", ".webp"]
        ]

        if images:
            print(f"{folder.relative_to(dataset)}: {len(images)} images")
            total += len(images)

print("\nTotal Images:", total)