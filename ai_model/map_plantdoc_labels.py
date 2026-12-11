from pathlib import Path
import pandas as pd

base = Path(__file__).parent

df = pd.read_csv(base / "plantdoc_clean_dataset.csv")

mapping = {
    "Potato leaf early blight": "Potato___Early_blight",
    "Potato leaf late blight": "Potato___Late_blight",
    "Tomato leaf": "Tomato___healthy",
    "Tomato Early blight leaf": "Tomato___Early_blight",
    "Tomato leaf bacterial spot": "Tomato___Bacterial_spot",
    "Tomato leaf late blight": "Tomato___Late_blight",
    "Tomato leaf mosaic virus": "Tomato___Tomato_mosaic_virus",
    "Tomato leaf yellow virus": "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato mold leaf": "Tomato___Leaf_Mold",
    "Tomato Septoria leaf spot": "Tomato___Septoria_leaf_spot",
    "Tomato two spotted spider mites leaf":
        "Tomato___Spider_mites Two-spotted_spider_mite"
}

df["label"] = df["category"].map(mapping)

df["label"] = df["label"].fillna("unsupported_leaf")

df["crop"] = df["label"].apply(
    lambda x: x.split("___")[0]
    if "___" in x else "unsupported"
)

df["leaf_label"] = "leaf"

df["supported"] = df["label"] != "unsupported_leaf"

df.to_csv(
    base / "plantdoc_mapped.csv",
    index=False
)

print("Total Images:", len(df))

print("\nDisease Distribution:")
print(df["label"].value_counts())

print("\nCrop Distribution:")
print(df["crop"].value_counts())

print("\nSupported and Unsupported Images:")
print(df.groupby(["split", "supported"]).size())

print("\nDisease Label Mapping Completed")