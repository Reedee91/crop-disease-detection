from pathlib import Path
import pandas as pd
from sklearn.model_selection import train_test_split

base = Path(__file__).parent

df = pd.read_csv(base / "clean_leaf_dataset.csv")

train, temp = train_test_split(
    df,
    test_size=0.30,
    stratify=df["label"],
    random_state=42
)

val, test = train_test_split(
    temp,
    test_size=0.50,
    stratify=temp["label"],
    random_state=42
)

train.to_csv(base / "leaf_train.csv", index=False)
val.to_csv(base / "leaf_validation.csv", index=False)
test.to_csv(base / "leaf_test.csv", index=False)

print("Training Images:", len(train))
print("Validation Images:", len(val))
print("Testing Images:", len(test))

print("\nTraining Distribution:")
print(train["label"].value_counts())

print("\nValidation Distribution:")
print(val["label"].value_counts())

print("\nTesting Distribution:")
print(test["label"].value_counts())

print("\nLeaf Dataset Splitting Completed")