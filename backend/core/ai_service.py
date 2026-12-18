
from pathlib import Path
import sys

# Project root directory
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# AI model directory
AI_MODEL_DIR = PROJECT_ROOT / "ai_model"

if not AI_MODEL_DIR.exists():
    raise FileNotFoundError(
        f"AI model directory not found: {AI_MODEL_DIR}"
    )

# Add AI model directory to Python path
if str(AI_MODEL_DIR) not in sys.path:
    sys.path.insert(0, str(AI_MODEL_DIR))


def run_prediction(image_path):
    """
    Run ONNX crop disease prediction.
    """
    from predict import predict_disease

    return predict_disease(str(image_path))
