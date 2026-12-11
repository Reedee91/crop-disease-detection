from pathlib import Path
import pandas as pd
import json

base = Path(__file__).parent

df = pd.read_csv(base / "plantdoc_final.csv")

with open(base / "class_names.json") as f:
    classes = json.load(f)

train = df[df["split"] == "train"]
test = df[df["split"] == "test"]

results = []

for label in classes:
    train_count = (train["label"] == label).sum()
    test_count = (test["label"] == label).sum()

    results.append({
        "Disease": label,
        "Field_Train": train_count,
        "Field_Test": test_count,
        "Additional_Needed": max(0, 100 - train_count)
    })

report = pd.DataFrame(results)

print(report.to_string(index=False))

print("\nAdditional Images Needed:",
      report["Additional_Needed"].sum())

report.to_csv(
    base / "dataset_gap_report.csv",
    index=False
)

print("\nDataset Gap Analysis Completed")