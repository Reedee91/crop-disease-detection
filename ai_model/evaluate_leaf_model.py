from pathlib import Path
import tensorflow as tf
import pandas as pd
import numpy as np
from PIL import Image
import matplotlib.pyplot as plt
from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay,
    accuracy_score
)

base = Path(__file__).parent

model = tf.keras.models.load_model(
    base / "models" / "leaf_detector_best.keras",
    compile=False
)

test = pd.read_csv(base / "leaf_test.csv")

classes = ["leaf", "non_leaf"]
class_map = {"leaf": 0, "non_leaf": 1}

images = []

for path in test["image_path"]:
    with Image.open(base / path) as img:
        img = img.convert("RGB")
        img = img.resize((224, 224))
        images.append(np.array(img, dtype=np.float32))

images = np.array(images)

images = tf.keras.applications.mobilenet_v2.preprocess_input(images)

y_true = test["label"].map(class_map).to_numpy()

predictions = model.predict(images, batch_size=16)

y_pred = np.argmax(predictions, axis=1)

accuracy = accuracy_score(y_true, y_pred)

print("\n========== LEAF MODEL EVALUATION ==========")
print(f"Test Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(
    y_true, y_pred,
    target_names=classes,
    zero_division=0
))

report = classification_report(
    y_true, y_pred,
    target_names=classes,
    output_dict=True,
    zero_division=0
)

pd.DataFrame(report).transpose().to_csv(
    base / "leaf_classification_report.csv"
)

cm = confusion_matrix(y_true, y_pred)

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=classes
)

display.plot(cmap="Blues")

plt.title("Leaf Detection Confusion Matrix")
plt.savefig(base / "leaf_confusion_matrix.png")
plt.close()

print("\nConfusion Matrix:")
print(cm)

print("\nLeaf Model Evaluation Completed")