from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
from PIL import Image

base = Path(__file__).parent
df = pd.read_csv(base / "plantdoc_final.csv")

train = df[df["split"] == "train"]

crops = ["Potato", "Tomato", "unsupported"]

fig, axes = plt.subplots(3, 5, figsize=(16, 10))

for i, crop in enumerate(crops):
    sample = train[train["crop"] == crop].sample(
        5, random_state=42
    )

    for j, (_, row) in enumerate(sample.iterrows()):
        with Image.open(base / row["image_path"]) as img:
            axes[i, j].imshow(img.convert("RGB"))

        axes[i, j].set_title(
            row["category"], fontsize=9
        )

        axes[i, j].axis("off")

plt.tight_layout()

plt.savefig(
    base / "plantdoc_preview.png",
    dpi=150
)

plt.show()