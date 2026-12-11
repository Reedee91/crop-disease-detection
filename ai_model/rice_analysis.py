from pathlib import Path

dataset = Path(__file__).parent / "dataset" / "rice" / "Rice_Leaf_AUG"

total_original = 0
total_augmented = 0

for folder in sorted(dataset.iterdir()):
    if folder.is_dir():
        original = 0
        augmented = 0

        for file in folder.iterdir():
            if file.is_file() and file.suffix.lower() in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
                if file.name.lower().startswith("aug_"):
                    augmented += 1
                else:
                    original += 1

        print(folder.name)
        print("Original Candidates:", original)
        print("Augmented:", augmented)
        print()

        total_original += original
        total_augmented += augmented

print("Total Original Candidates:", total_original)
print("Total Augmented:", total_augmented)
print("Total Images:", total_original + total_augmented)