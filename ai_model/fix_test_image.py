from pathlib import Path
from PIL import Image

base = Path(__file__).parent
folder = base / "real_world_tests"

source = folder / "low_resolution_leaf.jpeg"
destination = folder / "low_resolution_128.jpeg"

with Image.open(source) as img:
    img = img.convert("RGB")
    img = img.resize((128, 128))
    img.save(destination)

print("New Image Resolution: 128 x 128")
print("Low Resolution Image Created")