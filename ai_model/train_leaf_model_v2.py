from pathlib import Path
import tensorflow as tf
import pandas as pd
import numpy as np
from PIL import Image
import json

base = Path(__file__).parent
model_dir = base / "models"
model_dir.mkdir(exist_ok=True)

tf.keras.utils.set_random_seed(42)

train = pd.read_csv(base / "leaf_train_v2_clean.csv")
val = pd.read_csv(base / "leaf_validation.csv")

class_map = {"leaf": 0, "non_leaf": 1}

with open(base / "leaf_class_weights.json") as f:
    weights = {int(k): v for k, v in json.load(f).items()}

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
    tf.keras.layers.RandomZoom(0.1),
    tf.keras.layers.RandomContrast(0.2)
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

base_model = tf.keras.applications.MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

model = tf.keras.Sequential([
    tf.keras.Input(shape=(224, 224, 3)),
    base_model,
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(2, activation="softmax")
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

callbacks = [
    tf.keras.callbacks.ModelCheckpoint(
        str(model_dir / "leaf_detector_v2_best.keras"),
        monitor="val_loss",
        save_best_only=True
    ),
    tf.keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=3,
        restore_best_weights=True
    )
]

model.summary()

history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=5,
    class_weight=weights,
    callbacks=callbacks
)

model.save(str(model_dir / "leaf_detector_v2.keras"))

pd.DataFrame(history.history).to_csv(
    base / "leaf_training_history_v2.csv",
    index=False
)

print("\nLeaf Model V2 Training Completed")
print("Model Saved Successfully")