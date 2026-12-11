from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
from PIL import Image

base = Path(__file__).parent
df = pd.read_csv(base / "clean_leaf_dataset.csv")

for label in ["leaf", "non_leaf"]:
    samples = df[df["label"] == label].sample(
        25, random_state=42
    )

    fig, axes = plt.subplots(5, 5, figsize=(12, 12))

    for ax, (_, row) in zip(axes.flat, samples.iterrows()):
        with Image.open(base / row["image_path"]) as img:
            ax.imshow(img.convert("RGB"))

        ax.set_title(Path(row["image_path"]).name, fontsize=8)
        ax.axis("off")

    fig.suptitle(label.upper())
    plt.tight_layout()
    plt.savefig(base / f"{label}_preview.png")
    plt.show()

print("Visual Preview Completed")