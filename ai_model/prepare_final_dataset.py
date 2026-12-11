from pathlib import Path
import pandas as pd
from sklearn.model_selection import train_test_split

base = Path(__file__).parent

train = pd.read_csv(base / "train.csv")
val = pd.read_csv(base / "validation.csv")
test = pd.read_csv(base / "test.csv")

plantdoc = pd.read_csv(base / "plantdoc_final.csv")
potato = pd.read_csv(base / "potato_field_final.csv")

plantdoc = plantdoc[plantdoc["label"] != "unsupported_leaf"]

pd_train = plantdoc[plantdoc["split"] == "train"]
pd_test = plantdoc[plantdoc["split"] == "test"]

pd_train, pd_val = train_test_split(
    pd_train,
    test_size=0.15,
    random_state=42,
    stratify=pd_train["label"]
)

p_train, p_temp = train_test_split(
    potato,
    test_size=0.30,
    random_state=42,
    stratify=potato["label"]
)

p_val, p_test = train_test_split(
    p_temp,
    test_size=0.50,
    random_state=42,
    stratify=p_temp["label"]
)

columns = ["image_path", "crop", "label"]

final_train = pd.concat([
    train[columns],
    pd_train[columns],
    p_train[columns]
], ignore_index=True)

final_val = pd.concat([
    val[columns],
    pd_val[columns],
    p_val[columns]
], ignore_index=True)

final_test = pd.concat([
    test[columns],
    pd_test[columns],
    p_test[columns]
], ignore_index=True)

final_train.to_csv(base / "final_train.csv", index=False)
final_val.to_csv(base / "final_validation.csv", index=False)
final_test.to_csv(base / "final_test.csv", index=False)

print("Training Images:", len(final_train))
print("Validation Images:", len(final_val))
print("Testing Images:", len(final_test))

print("\nTotal Images:",
      len(final_train) + len(final_val) + len(final_test))

print("\nTotal Classes:", final_train["label"].nunique())

print("\nTraining Class Distribution:")
print(final_train["label"].value_counts())

print("\nFinal Dataset Preparation Completed")