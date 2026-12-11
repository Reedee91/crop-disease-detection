from pathlib import Path
import tensorflow as tf
import numpy as np
from PIL import Image
import json
import sys
from image_validation import validate_image

base = Path(__file__).parent

disease_model = tf.keras.models.load_model(
    base / "models" / "mobilenetv2_v2_best.keras",
    compile=False
)

leaf_model = tf.keras.models.load_model(base / "models" / "leaf_detector_v2_best.keras", compile=False)

with open(base / "class_names.json") as f:
    classes = json.load(f)

THRESHOLD = 0.75
LEAF_THRESHOLD = 0.80
MODEL_VERSION = "v2.0"

def predict_disease(image_path):
    validation = validate_image(image_path)

    if not validation["valid"]:
        return {
            "status": "rejected",
            "message": validation["message"]
        }

    with Image.open(image_path) as img:
        img = img.convert("RGB")
        img = img.resize((224, 224))
        image = np.array(img, dtype=np.float32)

    image = np.expand_dims(image, axis=0)

    image = tf.keras.applications.mobilenet_v2.preprocess_input(image)

    leaf_prediction = leaf_model.predict(image, verbose=0)[0]

    leaf_confidence = float(leaf_prediction[0])

    if leaf_confidence < LEAF_THRESHOLD:
        return {
            "status": "rejected",
            "message": "Please upload a clear leaf image",
            "leaf_confidence": round(leaf_confidence * 100, 2)
        }

    prediction = disease_model.predict(image, verbose=0)[0]

    index = int(np.argmax(prediction))
    confidence = float(prediction[index])

    label = classes[index]
    crop, disease = label.split("___", 1)
    disease = disease.replace("_", " ").title()

    if confidence < THRESHOLD:
        status = "uncertain"
    elif "healthy" in disease.lower():
        status = "healthy"
    else:
        status = "detected"

    return {
        "crop": crop.title(),
        "predicted_disease": crop.title() + " " + disease,
        "class_label": label,
        "leaf_confidence": round(leaf_confidence * 100, 2),
        "confidence_score": round(confidence, 4),
        "confidence_percentage": round(confidence * 100, 2),
        "status": status,
        "model_version": MODEL_VERSION
    }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        result = predict_disease(sys.argv[1])
        print(json.dumps(result, indent=4))
    else:
        print("Please provide an image path.")