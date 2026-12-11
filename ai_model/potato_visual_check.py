from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
from PIL import Image

base = Path(__file__).parent
df = pd.read_csv(base / "potato_field_final.csv")

labels = df["label"].unique()

fig, axes = plt.subplots(2, 5, figsize=(15, 7))

for i, label in enumerate(labels):
    sample = df[df["label"] == label].sample(5, random_state=42)

    for j, (_, row) in enumerate(sample.iterrows()):
        with Image.open(base / row["image_path"]) as img:
            axes[i, j].imshow(img.convert("RGB"))

        axes[i, j].set_title(label, fontsize=9)
        axes[i, j].axis("off")

plt.tight_layout()
plt.savefig(base / "potato_field_preview.png")
plt.show()