from pathlib import Path
import pandas as pd
from predict import predict_disease

base = Path(__file__).parent
folder = base / "real_world_tests"

results = []

for image in sorted(folder.iterdir()):
    if image.suffix.lower() not in [".jpg", ".jpeg", ".png", ".webp"]:
        continue

    print("\nTesting:", image.name)

    try:
        result = predict_disease(str(image))
    except Exception as e:
        result = {"status": "error", "message": str(e)}

    print(result)

    results.append({
        "image": image.name,
        "crop": result.get("crop", ""),
        "predicted_disease": result.get("predicted_disease", ""),
        "leaf_confidence": result.get("leaf_confidence", ""),
        "disease_confidence": result.get("confidence_percentage", ""),
        "status": result.get("status", ""),
        "message": result.get("message", "")
    })

df = pd.DataFrame(results)

df.to_csv(base / "real_world_test_report.csv", index=False)

print("\n========== REAL WORLD TEST REPORT ==========")
print(df.to_string(index=False))

print("\nTotal Images Tested:", len(df))
print("\nStatus Summary:")
print(df["status"].value_counts())

print("\nReal World Testing Completed")
print("Report Saved Successfully")