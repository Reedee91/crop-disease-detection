from pathlib import Path
import tensorflow as tf
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.metrics import classification_report
from sklearn.metrics import confusion_matrix
from sklearn.metrics import ConfusionMatrixDisplay
from sklearn.metrics import precision_score, recall_score, f1_score
from data_loader_v2 import test_ds, classes

base = Path(__file__).parent

model = tf.keras.models.load_model(
    base / "models" / "mobilenetv2_v2_best.keras"
)

loss, accuracy = model.evaluate(test_ds)

y_true = np.concatenate([
    labels.numpy() for images, labels in test_ds
])

predictions = model.predict(test_ds)
y_pred = np.argmax(predictions, axis=1)

precision = precision_score(
    y_true, y_pred, average="weighted", zero_division=0
)

recall = recall_score(
    y_true, y_pred, average="weighted", zero_division=0
)

f1 = f1_score(
    y_true, y_pred, average="weighted", zero_division=0
)

print("\n========== MODEL EVALUATION ==========")
print(f"Test Accuracy: {accuracy * 100:.2f}%")
print(f"Test Loss: {loss:.4f}")
print(f"Precision: {precision * 100:.2f}%")
print(f"Recall: {recall * 100:.2f}%")
print(f"F1 Score: {f1 * 100:.2f}%")

report = classification_report(
    y_true,
    y_pred,
    labels=list(range(len(classes))),
    target_names=classes,
    zero_division=0,
    output_dict=True
)

pd.DataFrame(report).transpose().to_csv(
    base / "classification_report_v2.csv"
)

cm = confusion_matrix(
    y_true,
    y_pred,
    labels=list(range(len(classes)))
)

pd.DataFrame(
    cm, index=classes, columns=classes
).to_csv(base / "confusion_matrix_v2.csv")

fig, ax = plt.subplots(figsize=(18, 15))

ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=classes
).plot(ax=ax, xticks_rotation=90, cmap="Blues")

plt.title("MobileNetV2 Confusion Matrix")
plt.tight_layout()
plt.savefig(base / "confusion_matrix_v2.png", dpi=200)
plt.close()

print("\nEvaluation Completed Successfully")