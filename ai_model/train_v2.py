from pathlib import Path
import tensorflow as tf
import pandas as pd
from data_loader_v2 import train_ds, val_ds, classes, train

base = Path(__file__).parent
model_dir = base / "models"

tf.keras.utils.set_random_seed(42)

model = tf.keras.models.load_model(
    model_dir / "mobilenetv2_best.keras",
    compile=False
)

counts = train["label"].value_counts()

class_weights = {
    i: float((len(train) / (len(classes) * counts[label])) ** 0.5)
    for i, label in enumerate(classes)
}

model.compile(
    optimizer=tf.keras.optimizers.Adam(0.0001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

callbacks = [
    tf.keras.callbacks.ModelCheckpoint(
        str(model_dir / "mobilenetv2_v2_best.keras"),
        monitor="val_loss",
        save_best_only=True
    ),
    tf.keras.callbacks.EarlyStopping(
        monitor="val_loss",
        patience=2,
        restore_best_weights=True
    ),
    tf.keras.callbacks.CSVLogger(
        str(base / "training_log_v2.csv")
    )
]

history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=5,
    class_weight=class_weights,
    callbacks=callbacks
)

model.save(model_dir / "mobilenetv2_v2.keras")

pd.DataFrame(history.history).to_csv(
    base / "training_history_v2.csv",
    index=False
)

print("Model V2 Training Completed Successfully")