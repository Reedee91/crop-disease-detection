from pathlib import Path
from PIL import Image
import hashlib
import pandas as pd

base = Path(__file__).parent
dataset = base / "dataset" / "leaf_detection"

seen = {}
records = []
corrupted = 0
duplicates = 0
conflicts = set()

for label in ["leaf", "non_leaf"]:
    for path in sorted((dataset / label).iterdir()):
        if not path.is_file():
            continue

        try:
            with Image.open(path) as img:
                img.verify()

            with Image.open(path) as img:
                img.load()

            file_hash = hashlib.sha256(
                path.read_bytes()
            ).hexdigest()

            if file_hash in seen:
                duplicates += 1

                if seen[file_hash] != label:
                    conflicts.add(file_hash)

                continue

            seen[file_hash] = label

            records.append({
                "image_path": path.relative_to(base).as_posix(),
                "label": label,
                "hash": file_hash
            })

        except Exception:
            corrupted += 1

df = pd.DataFrame(records)
df = df[~df["hash"].isin(conflicts)]

df.to_csv(base / "clean_leaf_dataset.csv", index=False)

print("\n========== LEAF DATASET REPORT ==========")
print("Corrupted Images:", corrupted)
print("Duplicate Images:", duplicates)
print("Conflicting Hashes:", len(conflicts))
print("Total Usable Images:", len(df))
print("\nClass Distribution:")
print(df["label"].value_counts())
print("\nDataset Verification Completed")