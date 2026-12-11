from pathlib import Path
import pandas as pd
from sklearn.model_selection import train_test_split

base = Path(__file__).parent
df = pd.read_csv(base / "clean_dataset.csv")

other = df[df["crop"] != "tomato"]
tomato = df[df["crop"] == "tomato"]

train, remaining = train_test_split(
    other,
    test_size=0.30,
    stratify=other["label"],
    random_state=42
)

val, test = train_test_split(
    remaining,
    test_size=0.50,
    stratify=remaining["label"],
    random_state=42
)

tomato_train = tomato[tomato["source_split"] == "train"]
tomato_test = tomato[tomato["source_split"] == "val"]

t_train, t_val = train_test_split(
    tomato_train,
    test_size=0.15,
    stratify=tomato_train["label"],
    random_state=42
)

train = pd.concat([train, t_train])
val = pd.concat([val, t_val])
test = pd.concat([test, tomato_test])

train.to_csv(base / "train.csv", index=False)
val.to_csv(base / "validation.csv", index=False)
test.to_csv(base / "test.csv", index=False)

print("Training Images:", len(train))
print("Validation Images:", len(val))
print("Testing Images:", len(test))
print("Total Images:", len(train) + len(val) + len(test))

print("\nDataset Split Completed Successfully")