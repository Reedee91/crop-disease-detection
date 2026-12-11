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

    if width < 224 or height < 224:
        continue

    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)

    original_blur = cv2.Laplacian(gray, cv2.CV_64F).var()

    scale = 512 / max(width, height)

    resized = cv2.resize(
        gray,
        (max(1, round(width * scale)),
         max(1, round(height * scale))),
        interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_LINEAR
    )

    new_blur = cv2.Laplacian(resized, cv2.CV_64F).var()

    results.append({
        "Image": path.name,
        "Original_Blur": round(original_blur, 2),
        "Standardized_Blur": round(new_blur, 2)
    })

df = pd.DataFrame(results)

print(df.to_string(index=False))

df.to_csv(base / "blur_analysis.csv", index=False)

print("\nBlur Analysis Completed")