from pathlib import Path
import pandas as pd
import tensorflow as tf
from PIL import Image
import numpy as np
import json

base = Path(__file__).parent

train = pd.read_csv(base / "final_train.csv")
val = pd.read_csv(base / "final_validation.csv")
test = pd.read_csv(base / "final_test.csv")

classes = sorted(train["label"].unique())
class_map = {name: i for i, name in enumerate(classes)}

with open(base / "class_names.json", "w") as f:
    json.dump(classes, f, indent=4)

def read_image(path):
    path = path.numpy().decode("utf-8")

    with Image.open(path) as img:
        img = img.convert("RGB")
        img = img.resize((224, 224))
        return np.array(img, dtype=np.float32)

def load_image(path, label):
    image = tf.py_function(read_image, [path], tf.float32)
    image.set_shape((224, 224, 3))
    return image, label

augmentation = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.1),
    tf.keras.layers.RandomZoom(0.1)
])

def prepare(image, label, training=False):
    if training:
        image = augmentation(image, training=True)

    image = tf.keras.applications.mobilenet_v2.preprocess_input(image)
    return image, label

def create_dataset(df, training=False):
    paths = [str(base / p) for p in df["image_path"]]
    labels = df["label"].map(class_map).astype("int32").tolist()

    ds = tf.data.Dataset.from_tensor_slices((paths, labels))

    if training:
        ds = ds.shuffle(len(df), seed=42)

    ds = ds.map(load_image, num_parallel_calls=2)
    ds = ds.batch(16)
    ds = ds.map(lambda x, y: prepare(x, y, training))

    return ds.prefetch(1)

train_ds = create_dataset(train, True)
val_ds = create_dataset(val)
test_ds = create_dataset(test)

if __name__ == "__main__":
    print("Total Classes:", len(classes))
    print("Training Images:", len(train))
    print("Validation Images:", len(val))
    print("Testing Images:", len(test))

    for images, labels in train_ds.take(1):
        print("Image Batch Shape:", images.shape)
        print("Label Batch Shape:", labels.shape)
        print("Minimum Pixel:", float(tf.reduce_min(images)))
        print("Maximum Pixel:", float(tf.reduce_max(images)))

    print("Data Loader Ready Successfully")