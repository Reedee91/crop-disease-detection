from pathlib import Path
import tensorflow as tf
import onnxruntime as ort
import numpy as np
from PIL import Image

base = Path(__file__).parent

with Image.open(base / "test_leaf.jpg") as img:
    image = np.array(
        img.convert("RGB").resize((224, 224)),
        dtype=np.float32
    )

image = np.expand_dims(image, axis=0)
image = image / 127.5 - 1.0

models = [
    ("mobilenetv2_v2_best.keras", "disease_model.onnx"),
    ("leaf_detector_v2_best.keras", "leaf_detector.onnx")
]

for keras_name, onnx_name in models:
    model = tf.keras.models.load_model(
        base / "models" / keras_name,
        compile=False
    )

    session = ort.InferenceSession(
        str(base / "models" / onnx_name),
        providers=["CPUExecutionProvider"]
    )

    keras_result = model.predict(image, verbose=0)

    onnx_result = session.run(
        None,
        {session.get_inputs()[0].name: image}
    )[0]

    print("\nModel:", onnx_name)
    print("Keras Class:", np.argmax(keras_result))
    print("ONNX Class:", np.argmax(onnx_result))
    print("Maximum Difference:",
          np.max(np.abs(keras_result - onnx_result)))

    print("Prediction Match:",
          np.allclose(keras_result, onnx_result, atol=1e-4))