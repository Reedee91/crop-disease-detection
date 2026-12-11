from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
from PIL import Image

base = Path(__file__).parent

df = pd.read_csv(base / "train.csv")

fig, axes = plt.subplots(3, 5, figsize=(15, 9))

for i, crop in enumerate(["potato", "rice", "tomato"]):

    group = df[df["crop"].str.lower() == crop]

    samples = group.sample(5, random_state=42)

    for j, (_, row) in enumerate(samples.iterrows()):

        with Image.open(base / row["image_path"]) as img:
            axes[i, j].imshow(img.convert("RGB"))

        axes[i, j].set_title(crop.title())
        axes[i, j].axis("off")

plt.tight_layout()
plt.savefig(base / "crop_dataset_preview.png")
plt.show()