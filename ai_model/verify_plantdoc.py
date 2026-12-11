from pathlib import Path
from PIL import Image
import hashlib
import pandas as pd

base = Path(__file__).parent
dataset = base / "dataset" / "plantdoc_clean"

results = []
corrupted = 0

for split in ["train", "test"]:
    for path in sorted((dataset / split).rglob("*")):

        if path.suffix.lower() not in [".jpg", ".jpeg", ".png", ".webp"]:
            continue

        try:
            with Image.open(path) as img:
                img.verify()

            with Image.open(path) as img:
                img.load()

            file_hash = hashlib.sha256(
                path.read_bytes()
            ).hexdigest()

            results.append({
                "image_path": path.relative_to(base).as_posix(),
                "category": path.parent.name,
                "split": split,
                "hash": file_hash
            })

        except Exception:
            corrupted += 1
            print("Corrupted:", path.name)

df = pd.DataFrame(results)

duplicates = df["hash"].duplicated().sum()

train_hash = set(df[df["split"] == "train"]["hash"])
test_hash = set(df[df["split"] == "test"]["hash"])

leakage = train_hash & test_hash

conflicts = df.groupby("hash")["category"].nunique()
conflicts = set(conflicts[conflicts > 1].index)

clean = df[~df["hash"].isin(conflicts)]

clean = clean.sort_values(
    "split",
    ascending=True
)

clean = clean.drop_duplicates(subset=["hash"])

clean.to_csv(
    base / "plantdoc_clean_dataset.csv",
    index=False
)

print("\nValid Images:", len(df))
print("Corrupted Images:", corrupted)
print("Exact Duplicates:", duplicates)
print("Train-Test Leakage:", len(leakage))
print("Conflicting Labels:", len(conflicts))
print("Clean Images:", len(clean))

print("\nClean Dataset Distribution:")
print(clean["split"].value_counts())

print("\nPlantDoc Verification Completed")