from pathlib import Path
from PIL import Image
import pandas as pd
import hashlib

base = Path(__file__).parent
dataset = base / "dataset" / "potato_field"

mapping = {
    "Healthy": "Potato___healthy",
    "Late Blight": "Potato___Late_blight"
}

results = []
corrupted = 0

for category, label in mapping.items():
    for path in (dataset / category).rglob("*"):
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
                "crop": "Potato",
                "label": label,
                "hash": file_hash
            })

        except Exception:
            corrupted += 1

df = pd.DataFrame(results)

duplicates = df["hash"].duplicated().sum()

conflicts = df.groupby("hash")["label"].nunique()
conflicts = set(conflicts[conflicts > 1].index)

clean = df[~df["hash"].isin(conflicts)]
clean = clean.drop_duplicates(subset=["hash"])

clean.to_csv(
    base / "potato_field_clean.csv",
    index=False
)

print("Valid Images:", len(df))
print("Corrupted Images:", corrupted)
print("Exact Duplicates:", duplicates)
print("Conflicting Hashes:", len(conflicts))
print("Clean Images:", len(clean))

print("\nDisease Distribution:")
print(clean["label"].value_counts())

print("\nPotato Field Verification Completed")