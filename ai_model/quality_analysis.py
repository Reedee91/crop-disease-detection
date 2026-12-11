from pathlib import Path
from PIL import Image
import cv2
import numpy as np
import pandas as pd

base = Path(__file__).parent
folder = base / "real_world_tests"

results = []

for path in sorted(folder.iterdir()):
    if path.suffix.lower() not in [".jpg", ".jpeg", ".png", ".webp"]:
        continue

    with Image.open(path) as img:
        image = np.array(img.convert("RGB"))

    height, width = image.shape[:2]

    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)

    blur = cv2.Laplacian(gray, cv2.CV_64F).var()
    brightness = np.mean(gray)

    results.append({
        "Image": path.name,
        "Width": width,
        "Height": height,
        "Blur": round(blur, 2),
        "Brightness": round(brightness, 2)
    })

df = pd.DataFrame(results)

print(df.to_string(index=False))

df.to_csv(base / "quality_analysis.csv", index=False)

print("\nQuality Analysis Completed")