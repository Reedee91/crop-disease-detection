from pathlib import Path
import tensorflow as tf
import pandas as pd
import numpy as np
from PIL import Image
from sklearn.metrics import classification_report, confusion_matrix
import matplotlib.pyplot as plt

base = Path(__file__).parent

model = tf.keras.models.load_model(
    base / "models" / "leaf_detector_v2_best.keras",
    compile=False
)

test = pd.read_csv(base / "leaf_test.csv")

classes = ["leaf", "non_leaf"]
class_map = {"leaf": 0, "non_leaf": 1}

images = []
labels = []

for _, row in test.iterrows():
    with Image.open(base / row["image_path"]) as img:
        img = img.convert("RGB").resize((224, 224))
        images.append(np.array(img, dtype=np.float32))

    labels.append(class_map[row["label"]])

images = np.array(images)

images = tf.keras.applications.mobilenet_v2.preprocess_input(images)

predictions = model.predict(images, batch_size=16)

predicted = np.argmax(predictions, axis=1)

accuracy = np.mean(predicted == np.array(labels))

print("\nTest Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(labels, predicted, target_names=classes))

report = classification_report(
    labels, predicted,
    target_names=classes,
    output_dict=True
)

pd.DataFrame(report).transpose().to_csv(
    base / "leaf_classification_report_v2.csv"
)

cm = confusion_matrix(labels, predicted)

print("\nConfusion Matrix:")
print(cm)

plt.figure(figsize=(6, 5))
plt.imshow(cm, cmap="Blues")
plt.xticks([0, 1], classes)
plt.yticks([0, 1], classes)

for i in range(2):
    for j in range(2):
        plt.text(j, i, cm[i, j], ha="center", va="center")

plt.xlabel("Predicted Label")
plt.ylabel("Actual Label")
plt.title("Leaf Detector V2 Confusion Matrix")
plt.colorbar()
plt.tight_layout()

plt.savefig(base / "leaf_confusion_matrix_v2.png")
plt.close()

print("\nLeaf Model V2 Evaluation Completed")