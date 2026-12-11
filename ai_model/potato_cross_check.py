from pathlib import Path
import pandas as pd
import hashlib

base = Path(__file__).parent

potato = pd.read_csv(base / "potato_field_clean.csv")

old_hashes = set()

files = [
    "train.csv",
    "validation.csv",
    "test.csv",
    "leaf_train_v2_clean.csv",
    "leaf_validation.csv",
    "leaf_test.csv",
    "plantdoc_final.csv"
]

for filename in files:
    df = pd.read_csv(base / filename)

    for path in df["image_path"]:
        file_hash = hashlib.sha256(
            (base / path).read_bytes()
        ).hexdigest()

        old_hashes.add(file_hash)

    print("Checked:", filename)

duplicates = potato[potato["hash"].isin(old_hashes)]

clean = potato[~potato["hash"].isin(old_hashes)]

duplicates.to_csv(
    base / "potato_cross_duplicates.csv",
    index=False
)

clean.to_csv(
    base / "potato_field_final.csv",
    index=False
)

print("\nPrevious Unique Images:", len(old_hashes))
print("Potato Field Images:", len(potato))
print("Cross-dataset Duplicates:", len(duplicates))
print("Remaining Images:", len(clean))

print("\nDisease Distribution:")
print(clean["label"].value_counts())

print("\nPotato Cross-dataset Verification Completed")