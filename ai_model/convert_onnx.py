from pathlib import Path
import tensorflow as tf
import tf2onnx
import onnx

base = Path(__file__).parent
model_dir = base / "models"

models = {
    "mobilenetv2_v2_best.keras": "disease_model.onnx",
    "leaf_detector_v2_best.keras": "leaf_detector.onnx"
}

for keras_name, onnx_name in models.items():

    model = tf.keras.models.load_model(
        model_dir / keras_name,
        compile=False
    )

    signature = [
        tf.TensorSpec(
            (None, 224, 224, 3),
            tf.float32,
            name="input"
        )
    ]

    @tf.function(input_signature=signature)
    def inference(x):
        return model(x, training=False)

    output = model_dir / onnx_name

    tf2onnx.convert.from_function(
        inference,
        input_signature=signature,
        opset=17,
        output_path=str(output)
    )

    onnx.checker.check_model(str(output))

    print("Converted Successfully:", onnx_name)

print("\nAll ONNX Models Ready")