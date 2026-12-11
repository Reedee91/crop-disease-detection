from pathlib import Path
import pandas as pd
import hashlib

base = Path(__file__).parent

train = pd.read_csv(base / "leaf_train_v2.csv")
val = pd.read_csv(base / "leaf_validation.csv")
test = pd.read_csv(base / "leaf_test.csv")

def get_hash(path):
    return hashlib.sha256(
        (base / path).read_bytes()
    ).hexdigest()

for df in [train, val, test]:
    df["hash"] = df["image_path"].map(get_hash)

held_out = set(val["hash"]) | set(test["hash"])

leakage = train["hash"].isin(held_out).sum()

combined = pd.concat([train, val, test])

conflicts = combined.groupby("hash")["label"].nunique()
conflicts = set(conflicts[conflicts > 1].index)

clean = train[~train["hash"].isin(held_out | conflicts)]
clean = clean.drop_duplicates(subset=["hash"])

clean.to_csv(base / "leaf_train_v2_clean.csv", index=False)

print("Original Training Images:", len(train))
print("Training Duplicates:", train["hash"].duplicated().sum())
print("Data Leakage:", leakage)
print("Conflicting Hashes:", len(conflicts))
print("Validation-Test Overlap:",
      len(set(val["hash"]) & set(test["hash"])))
print("Clean Training Images:", len(clean))

print("\nClass Distribution:")
print(clean["label"].value_counts())

print("\nDataset V2 Verification Completed")