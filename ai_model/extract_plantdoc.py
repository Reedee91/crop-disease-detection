from pathlib import Path
import subprocess

base = Path(__file__).parent
repo = base / "dataset" / "plantdoc"
destination = base / "dataset" / "plantdoc_clean"

destination.mkdir(exist_ok=True)

files = subprocess.check_output(
    ["git", "-C", str(repo), "ls-tree", "-r", "-z", "HEAD"]
).decode("utf-8").split("\0")

count = 0

for entry in files:
    if not entry:
        continue

    metadata, filename = entry.split("\t", 1)
    mode, kind, object_id = metadata.split()

    path = Path(filename)

    if kind != "blob":
        continue

    if path.suffix.lower() not in [".jpg", ".jpeg", ".png", ".webp"]:
        continue

    output = destination / path.parent / (
        object_id + path.suffix.lower()
    )

    output.parent.mkdir(parents=True, exist_ok=True)

    if not output.exists():
        data = subprocess.check_output(
            ["git", "-C", str(repo), "cat-file", "blob", object_id]
        )

        output.write_bytes(data)

    count += 1

    if count % 100 == 0:
        print("Extracted:", count)

print("\nTotal Image Entries Processed:", count)
print("PlantDoc Extraction Completed")