from pathlib import Path
import tensorflow as tf
import numpy as np
import pandas as pd
from data_loader import val_ds

base = Path(__file__).parent

model = tf.keras.models.load_model(
    base / "models" / "mobilenetv2_best.keras"
)

predictions = model.predict(val_ds)

y_true = np.concatenate([
    labels.numpy() for images, labels in val_ds
])

y_pred = np.argmax(predictions, axis=1)
confidence = np.max(predictions, axis=1)

results = []

for threshold in [0.50, 0.60, 0.70, 0.75, 0.80, 0.85, 0.90]:

    accepted = confidence >= threshold
    detected = int(np.sum(accepted))
    uncertain = len(confidence) - detected

    accuracy = (
        np.mean(y_pred[accepted] == y_true[accepted]) * 100
        if detected > 0 else 0
    )

    coverage = detected / len(confidence) * 100

    results.append({
        "Threshold": threshold,
        "Detected": detected,
        "Uncertain": uncertain,
        "Accepted Accuracy": round(accuracy, 2),
        "Coverage": round(coverage, 2)
    })

report = pd.DataFrame(results)

print("\n========== CONFIDENCE ANALYSIS ==========")
print(report.to_string(index=False))

report.to_csv(
    base / "confidence_report.csv",
    index=False
)

print("\nConfidence Analysis Completed Successfully")