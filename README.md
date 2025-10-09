# Blood Cell Classification System

A web-based application for classifying blood cell images using a Convolutional Neural Network (CNN) built with PyTorch and Flask.

## 🩸 Features

- **High Accuracy**: 94.92% test accuracy on blood cell classification
- **8 Blood Cell Types**: Classifies basophil, eosinophil, erythroblast, IG, lymphocyte, monocyte, neutrophil, and platelet
- **Modern Web Interface**: Beautiful, responsive UI built with Bootstrap 5
- **Real-time Prediction**: Instant classification with confidence scores
- **Drag & Drop Upload**: Easy image upload with drag and drop support
- **Detailed Results**: Shows probability scores for all blood cell types

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Clone or download the project**
   ```bash
   cd project_blood
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
project_blood/
├── app.py                 # Main Flask application
├── cnn_model.pth         # Trained PyTorch model
├── requirements.txt      # Python dependencies
├── README.md            # This file
├── templates/           # HTML templates
│   ├── base.html       # Base template
│   ├── index.html      # Home page
│   └── about.html      # About page
├── static/             # Static files
│   ├── css/
│   │   └── style.css   # Custom styles
│   └── js/
│       └── main.js     # JavaScript functionality
└── bloodcells_dataset/ # Training dataset
    ├── basophil/       # 1,218 images
    ├── eosinophil/     # 3,117 images
    ├── erythroblast/   # 1,551 images
    ├── ig/            # 2,895 images
    ├── lymphocyte/     # 1,214 images
    ├── monocyte/      # 1,420 images
    ├── neutrophil/    # 3,329 images
    ├── platelet/      # 2,348 images
    ├── train/         # 13,671 training images
    └── test/          # 3,421 test images
```

## 🧠 Model Architecture

The CNN model consists of:

- **3 Convolutional Layers**: 32, 64, and 128 filters
- **Max Pooling**: After each convolutional layer
- **Dropout**: 0.3 dropout rate for regularization
- **2 Fully Connected Layers**: 256 and 8 neurons
- **ReLU Activation**: Applied throughout the network

### Training Details

- **Framework**: PyTorch
- **Optimizer**: Adam (learning rate: 0.001)
- **Loss Function**: CrossEntropyLoss
- **Epochs**: 10
- **Batch Size**: 32
- **Image Size**: 128x128 pixels

## 🩸 Supported Blood Cell Types

| Blood Cell Type | Count | Function |
|----------------|-------|----------|
| **Basophil** | 1,218 | Allergic reactions |
| **Eosinophil** | 3,117 | Parasite defense |
| **Erythroblast** | 1,551 | Red blood cell precursor |
| **IG** | 2,895 | Immature granulocyte |
| **Lymphocyte** | 1,214 | Immune system |
| **Monocyte** | 1,420 | Phagocytosis |
| **Neutrophil** | 3,329 | Bacterial infection defense |
| **Platelet** | 2,348 | Blood clotting |

## 🖥️ Usage

1. **Upload Image**: Click "Choose File" or drag and drop a blood cell image
2. **Supported Formats**: JPG, PNG, GIF, BMP (max 16MB)
3. **Classify**: Click "Classify Blood Cell" to analyze the image
4. **View Results**: See the predicted class, confidence level, and all probabilities

## 🔧 API Endpoints

- `GET /` - Home page
- `POST /predict` - Upload and classify blood cell image
- `GET /about` - About page with model information

### Prediction API

**Endpoint**: `POST /predict`

**Request**: Multipart form data with image file

**Response**:
```json
{
  "success": true,
  "predicted_class": "Neutrophil",
  "confidence": 89.5,
  "all_probabilities": {
    "Basophil": 0.02,
    "Eosinophil": 0.01,
    "Erythroblast": 0.05,
    "IG": 0.03,
    "Lymphocyte": 0.08,
    "Monocyte": 0.12,
    "Neutrophil": 0.89,
    "Platelet": 0.01
  },
  "image": "base64_encoded_image"
}
```

## 🛠️ Development

### Running in Development Mode

```bash
python app.py
```

The application will run on `http://localhost:5000` with debug mode enabled.

### Customizing the Model

To retrain the model with different parameters:

1. Modify the `CNN_Model` class in `app.py`
2. Adjust training parameters in the training script
3. Save the new model as `cnn_model.pth`

## 📊 Performance

- **Test Accuracy**: 94.92%
- **Training Set**: 13,671 images
- **Test Set**: 3,421 images
- **Total Dataset**: 17,092 blood cell images

## ⚠️ Disclaimer

This system is designed for educational and research purposes only. It should not be used as a substitute for professional medical diagnosis or treatment. Always consult with qualified healthcare professionals for medical decisions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you encounter any issues or have questions, please open an issue on the project repository.

---

**Built with ❤️ using Flask, PyTorch, and Bootstrap**
