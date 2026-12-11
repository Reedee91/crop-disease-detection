# Crop Disease Detection – AI Model Handover

## 1. Model Information

- Architecture: MobileNetV2
- Model Version: V2.0
- Training Framework: TensorFlow/Keras
- Deployment Format: ONNX
- Supported Crops: Rice, Potato and Tomato
- Total Disease and Healthy Classes: 19
- Total Dataset Images: 15,241
- Training Images: 11,566
- Validation Images: 2,134
- Testing Images: 1,541

## 2. Model Performance

| Metric | Result |
|---|---|
| Training Accuracy | 85.47% |
| Validation Accuracy | 84.21% |
| Test Accuracy | 84.04% |
| Precision (Weighted) | 84.59% |
| Recall (Weighted) | 84.04% |
| F1 Score (Weighted) | 84.00% |

## 3. Required Files

- models/disease_model.onnx
- models/leaf_detector.onnx
- class_names.json
- leaf_class_names.json
- image_validation.py
- predict.py

The existing predict.py uses TensorFlow and must be adapted to ONNX Runtime for backend deployment.

## 4. Backend Dependencies

Install the following packages:

`pip install onnxruntime numpy pillow opencv-python-headless`

## 5. Image Preprocessing

- Convert uploaded image to RGB.
- Resize image to 224 × 224 pixels using the same Pillow preprocessing as training.
- Convert pixel values to float32.
- Normalize using: image / 127.5 - 1.0
- Add batch dimension.
- Input shape: (1, 224, 224, 3)
- Input format: NHWC

## 6. Prediction Workflow

1. Receive uploaded image.
2. Validate image format, resolution, brightness and blur.
3. Run leaf_detector.onnx.
4. Reject images with leaf confidence below 0.80.
5. Run disease_model.onnx.
6. Identify the highest probability class.
7. Map the class index using class_names.json.
8. Return prediction, confidence and status.

## 7. Confidence Thresholds

- Leaf confidence threshold: 80%
- Disease confidence threshold: 75%

Prediction statuses:

- detected
- healthy
- uncertain
- rejected

For uncertain or rejected predictions, avoid presenting a confirmed disease diagnosis or treatment recommendation.

## 8. ONNX Verification

Both ONNX models were successfully converted using Opset 17.

Keras and ONNX predictions matched during the single-image conversion test.

## 9. Known Limitations

- The model supports only Rice, Potato and Tomato.
- Unsupported crop rejection is not fully reliable.
- Some valid natural leaf images may be rejected.
- Field-image predictions may be incorrect.
- The 85% test accuracy target was not achieved by V2.
- Near-duplicate and complete manual label verification remain incomplete.
- Confidence thresholds are provisional.
- EfficientNet-Lite comparison remains pending.
- Independent field evaluation and Django integration testing remain pending.

## 10. GitHub Instructions

Do not upload raw datasets, virtual environments, temporary files or unnecessary training checkpoints.

Include the required ONNX models, source code, class mappings, evaluation reports and documentation.

## 11. Handover Status

AI/ML baseline development, image preprocessing, model training, evaluation and ONNX conversion have been completed.

The models are ready for preliminary backend integration and further testing, subject to the documented limitations.

Prepared by: Zareen Tasnim Mou

Responsibility: AI/ML Model Development & Image