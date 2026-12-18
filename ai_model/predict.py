from pathlib import Path
import json
import sys

import numpy as np
import onnxruntime as ort
from PIL import Image

from image_validation import validate_image


BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

DISEASE_MODEL_PATH = MODEL_DIR / "disease_model.onnx"
LEAF_MODEL_PATH = MODEL_DIR / "leaf_detector.onnx"

DISEASE_THRESHOLD = 0.75
LEAF_THRESHOLD = 0.80
MODEL_VERSION = "v2.0-onnx"


with open(BASE_DIR / "class_names.json", "r", encoding="utf-8") as f:
    CLASSES = json.load(f)

with open(BASE_DIR / "leaf_class_names.json", "r", encoding="utf-8") as f:
    LEAF_CLASSES = json.load(f)


disease_session = ort.InferenceSession(
    str(DISEASE_MODEL_PATH),
    providers=["CPUExecutionProvider"]
)

leaf_session = ort.InferenceSession(
    str(LEAF_MODEL_PATH),
    providers=["CPUExecutionProvider"]
)

disease_input_name = disease_session.get_inputs()[0].name
leaf_input_name = leaf_session.get_inputs()[0].name

leaf_class_index = LEAF_CLASSES.index("leaf")


def preprocess_image(image_path):
    with Image.open(image_path) as img:
        img = img.convert("RGB")
        img = img.resize((224, 224))

        image = np.array(img, dtype=np.float32)

    image = image / 127.5 - 1.0
    image = np.expand_dims(image, axis=0)

    return image.astype(np.float32)


def predict_disease(image_path):

    validation = validate_image(image_path)

    if not validation["valid"]:
        return {
            "status": "rejected",
            "message": validation["message"],
            "model_version": MODEL_VERSION
        }

    try:
        image = preprocess_image(image_path)

        # Leaf detection
        leaf_output = leaf_session.run(
            None,
            {leaf_input_name: image}
        )[0][0]

        leaf_index = int(np.argmax(leaf_output))
        leaf_confidence = float(leaf_output[leaf_class_index])

        if leaf_index != leaf_class_index or leaf_confidence < LEAF_THRESHOLD:
            return {
                "status": "rejected",
                "message": "Please upload a clear leaf image",
                "leaf_confidence": round(leaf_confidence * 100, 2),
                "model_version": MODEL_VERSION
            }

        # Disease detection
        disease_output = disease_session.run(
            None,
            {disease_input_name: image}
        )[0][0]

        if len(disease_output) != len(CLASSES):
            raise ValueError("Disease class mapping does not match model output")

        index = int(np.argmax(disease_output))
        confidence = float(disease_output[index])

        label = CLASSES[index]
        crop, disease = label.split("___", 1)

        disease = disease.replace("_", " ").title()

        if confidence < DISEASE_THRESHOLD:
            status = "uncertain"
        elif "healthy" in disease.lower():
            status = "healthy"
        else:
            status = "detected"

        result = {
            "crop": crop.title(),
            "predicted_disease": crop.title() + " " + disease,
            "class_label": label,
            "leaf_confidence": round(leaf_confidence * 100, 2),
            "confidence_score": round(confidence, 4),
            "confidence_percentage": round(confidence * 100, 2),
            "status": status,
            "model_version": MODEL_VERSION
        }

        if status == "uncertain":
            result["message"] = (
                "Prediction confidence is below the required threshold. "
                "Please upload another clear image."
            )

        return result

    except Exception as error:
        return {
            "status": "error",
            "message": str(error),
            "model_version": MODEL_VERSION
        }


if __name__ == "__main__":
    if len(sys.argv) > 1:
        result = predict_disease(sys.argv[1])
        print(json.dumps(result, indent=4, ensure_ascii=False))
    else:
        print("Please provide an image path.")
