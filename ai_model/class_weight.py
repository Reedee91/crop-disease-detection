from pathlib import Path
import pandas as pd
import json

base = Path(__file__).parent

df = pd.read_csv(base / "leaf_train_v2_clean.csv")

total = len(df)
leaf = len(df[df["label"] == "leaf"])
non_leaf = len(df[df["label"] == "non_leaf"])

weights = {
    0: total / (2 * leaf),
    1: total / (2 * non_leaf)
}

print("Total Images:", total)
print("Leaf Images:", leaf)
print("Non-leaf Images:", non_leaf)

print("\nClass Weights:")
print("Leaf:", round(weights[0], 4))
print("Non-leaf:", round(weights[1], 4))

with open(base / "leaf_class_weights.json", "w") as f:
    json.dump(weights, f, indent=4)

print("\nClass Weight Calculation Completed")