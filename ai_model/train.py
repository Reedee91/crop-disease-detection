from pathlib import Path
import tensorflow as tf
import pandas as pd
from data_loader import train_ds, val_ds, classes

base = Path(__file__).parent
model_dir = base / "models"
model_dir.mkdir(exist_ok=True)

tf.keras.utils.set_random_seed(42)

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
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(len(classes), activation="softmax")
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

callbacks = [
    tf.keras.callbacks.ModelCheckpoint(
        str(model_dir / "mobilenetv2_best.keras"),
        monitor="val_loss",
        save_best_only=True
    ),
    tf.keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=3,
        restore_best_weights=True
    ),
    tf.keras.callbacks.CSVLogger(
        str(base / "training_log.csv")
    )
]

model.summary()

history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=5,
    callbacks=callbacks
)

model.save(str(model_dir / "mobilenetv2_v1.keras"))

pd.DataFrame(history.history).to_csv(
    base / "training_history.csv",
    index=False
)

print("\nModel Training Completed Successfully")
print("Model Saved Successfully")