from pathlib import Path
import pandas as pd
import hashlib

base = Path(__file__).parent

plantdoc = pd.read_csv(base / "plantdoc_mapped.csv")

old_hashes = set()

for filename in [
    "train.csv",
    "validation.csv",
    "test.csv",
    "leaf_train_v2_clean.csv",
    "leaf_validation.csv",
    "leaf_test.csv"
]:
    df = pd.read_csv(base / filename)

    for path in df["image_path"]:
        image = base / path

        file_hash = hashlib.sha256(
            image.read_bytes()
        ).hexdigest()

        old_hashes.add(file_hash)

    print("Checked:", filename)

duplicates = plantdoc[
    plantdoc["hash"].isin(old_hashes)
]

clean = plantdoc[
    ~plantdoc["hash"].isin(old_hashes)
]

duplicates.to_csv(
    base / "cross_dataset_duplicates.csv",
    index=False
)

clean.to_csv(
    base / "plantdoc_final.csv",
    index=False
)

print("\nPrevious Unique Images:", len(old_hashes))
print("PlantDoc Images:", len(plantdoc))
print("Cross-dataset Duplicates:", len(duplicates))
print("Remaining PlantDoc Images:", len(clean))

print("\nFinal Distribution:")
print(clean.groupby(["split", "crop"]).size())

print("\nCross-dataset Verification Completed")