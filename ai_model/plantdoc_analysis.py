from pathlib import Path
import pandas as pd

base = Path(__file__).parent
dataset = base / "dataset" / "plantdoc_clean"

results = []

for split in ["train", "test"]:
    folder = dataset / split

    for category in sorted(folder.iterdir()):
        if not category.is_dir():
            continue

        images = [
            p for p in category.rglob("*")
            if p.is_file() and p.suffix.lower()
            in [".jpg", ".jpeg", ".png", ".webp"]
        ]

        results.append({
            "Split": split,
            "Category": category.name,
            "Images": len(images)
        })

df = pd.DataFrame(results)

print(df.to_string(index=False))

print("\nTotal Images:", df["Images"].sum())

print("\nImages by Split:")
print(df.groupby("Split")["Images"].sum())

df.to_csv(base / "plantdoc_analysis.csv", index=False)

print("\nPlantDoc Analysis Completed")