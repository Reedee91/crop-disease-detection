from pathlib import Path
import pandas as pd

base = Path(__file__).parent

leaf = pd.read_csv(base / "leaf_train.csv")
crop = pd.read_csv(base / "train.csv")

samples = []

for name in ["Tomato", "Potato", "Rice"]:
    group = crop[
        crop["crop"].str.lower() == name.lower()
    ]

    selected = group.sample(
        min(667, len(group)),
        random_state=42
    ).copy()

    selected["label"] = "leaf"
    samples.append(selected)

new_leaf = pd.concat(samples, ignore_index=True)

new_leaf = new_leaf[["image_path", "label"]]

leaf = leaf[["image_path", "label"]]

combined = pd.concat(
    [leaf, new_leaf],
    ignore_index=True
)

combined = combined.drop_duplicates(
    subset=["image_path"]
)

combined.to_csv(
    base / "leaf_train_v2.csv",
    index=False
)

print("Previous Training Images:", len(leaf))
print("Additional Leaf Images:", len(new_leaf))
print("New Training Images:", len(combined))

print("\nClass Distribution:")
print(combined["label"].value_counts())

print("\nImproved Leaf Dataset Prepared")