import cv2
import numpy as np
from PIL import Image
import sys
import json

def validate_image(image_path):
    try:
        with Image.open(image_path) as img:
            image = np.array(img.convert("RGB"))

    except Exception:
        return {
            "valid": False,
            "message": "Invalid image file"
        }

    height, width = image.shape[:2]

    if width < 224 or height < 224:
        return {
            "valid": False,
            "message": "Image resolution is too low"
        }

    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)

    brightness = np.mean(gray)

    scale = 512 / max(width, height)

    resized = cv2.resize(
        gray,
        (max(1, round(width * scale)),
         max(1, round(height * scale))),
        interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR
    )

    blur = cv2.Laplacian(resized, cv2.CV_64F).var()

    if blur < 50:
        return {
            "valid": False,
            "message": "Image is too blurry"
        }

    if brightness < 40:
        return {
            "valid": False,
            "message": "Image is too dark"
        }

    if brightness > 220:
        return {
            "valid": False,
            "message": "Image is too bright"
        }

    return {
        "valid": True,
        "message": "Image quality is acceptable",
        "width": width,
        "height": height,
        "blur_score": round(float(blur), 2),
        "brightness": round(float(brightness), 2)
    }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        result = validate_image(sys.argv[1])
        print(json.dumps(result, indent=4))
    else:
        print("Please provide an image path.")