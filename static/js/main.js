// Main JavaScript for Blood Cell Classification System

document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const imageFile = document.getElementById('imageFile');
    const predictBtn = document.getElementById('predictBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const resultsSection = document.getElementById('resultsSection');
    const uploadedImage = document.getElementById('uploadedImage');
    const predictedClass = document.getElementById('predictedClass');
    const confidenceBar = document.getElementById('confidenceBar');
    const confidenceText = document.getElementById('confidenceText');
    const allProbabilities = document.getElementById('allProbabilities');

    // Form submission handler
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!imageFile.files[0]) {
            showAlert('Please select an image file first.', 'warning');
            return;
        }

        // Validate file type
        const file = imageFile.files[0];
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp'];
        
        if (!allowedTypes.includes(file.type)) {
            showAlert('Please upload a valid image file (JPG, PNG, GIF, BMP).', 'danger');
            return;
        }

        // Validate file size (16MB max)
        if (file.size > 16 * 1024 * 1024) {
            showAlert('File size too large. Please upload an image smaller than 16MB.', 'danger');
            return;
        }

        predictBloodCell();
    });

    // File input change handler
    imageFile.addEventListener('change', function() {
        if (this.files[0]) {
            // Show preview
            const reader = new FileReader();
            reader.onload = function(e) {
                uploadedImage.src = e.target.result;
            };
            reader.readAsDataURL(this.files[0]);
        }
    });

    // Main prediction function
    function predictBloodCell() {
        const formData = new FormData();
        formData.append('file', imageFile.files[0]);

        // Show loading state
        showLoading(true);
        hideResults();

        // Make prediction request
        fetch('/predict', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            showLoading(false);
            
            if (data.success) {
                displayResults(data);
            } else {
                showAlert(data.error || 'Prediction failed. Please try again.', 'danger');
            }
        })
        .catch(error => {
            showLoading(false);
            console.error('Error:', error);
            showAlert('An error occurred while processing your request. Please try again.', 'danger');
        });
    }

    // Display prediction results
    function displayResults(data) {
        // Update image
        uploadedImage.src = 'data:image/png;base64,' + data.image;
        
        // Update prediction
        predictedClass.textContent = data.predicted_class;
        
        // Update confidence bar
        const confidence = data.confidence;
        confidenceBar.style.width = confidence + '%';
        confidenceText.textContent = confidence + '%';
        
        // Update confidence bar color based on confidence level
        if (confidence >= 80) {
            confidenceBar.className = 'progress-bar bg-success';
        } else if (confidence >= 60) {
            confidenceBar.className = 'progress-bar bg-warning';
        } else {
            confidenceBar.className = 'progress-bar bg-danger';
        }
        
        // Display all probabilities
        displayAllProbabilities(data.all_probabilities);
        
        // Show results section
        showResults();
        
        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Display all class probabilities
    function displayAllProbabilities(probabilities) {
        allProbabilities.innerHTML = '';
        
        // Sort probabilities by value (descending)
        const sortedProbs = Object.entries(probabilities)
            .sort(([,a], [,b]) => b - a);
        
        sortedProbs.forEach(([className, probability]) => {
            const probItem = document.createElement('div');
            probItem.className = 'probability-item';
            
            const probBar = document.createElement('div');
            probBar.className = 'probability-bar';
            probBar.style.width = (probability * 100) + '%';
            probBar.textContent = className + ': ' + (probability * 100).toFixed(1) + '%';
            
            probItem.appendChild(probBar);
            allProbabilities.appendChild(probItem);
        });
    }

    // Show/hide loading spinner
    function showLoading(show) {
        if (show) {
            loadingSpinner.style.display = 'block';
            predictBtn.disabled = true;
            predictBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
        } else {
            loadingSpinner.style.display = 'none';
            predictBtn.disabled = false;
            predictBtn.innerHTML = '<i class="fas fa-search me-2"></i>Classify Blood Cell';
        }
    }

    // Show results section
    function showResults() {
        resultsSection.style.display = 'block';
        resultsSection.classList.add('fade-in');
    }

    // Hide results section
    function hideResults() {
        resultsSection.style.display = 'none';
        resultsSection.classList.remove('fade-in');
    }

    // Reset form
    window.resetForm = function() {
        uploadForm.reset();
        hideResults();
        hideLoading();
        clearAlerts();
    };

    // Show alert message
    function showAlert(message, type) {
        // Remove existing alerts
        clearAlerts();
        
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Insert alert before the upload form
        const uploadCard = document.querySelector('.card');
        uploadCard.parentNode.insertBefore(alertDiv, uploadCard);
        
        // Auto-dismiss after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }

    // Clear all alerts
    function clearAlerts() {
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => alert.remove());
    }

    // Hide loading (utility function)
    function hideLoading() {
        showLoading(false);
    }

    // Drag and drop functionality
    const uploadArea = document.querySelector('.card-body');
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            imageFile.files = files;
            imageFile.dispatchEvent(new Event('change'));
        }
    });

    // Add drag and drop styles
    const style = document.createElement('style');
    style.textContent = `
        .drag-over {
            border: 2px dashed #667eea !important;
            background-color: #f8f9ff !important;
        }
    `;
    document.head.appendChild(style);
});

// Utility function to format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
