// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
const loginBtn = document.getElementById('loginBtn');
const startFreeBtn = document.getElementById('startFreeBtn');
const heroTryBtn = document.getElementById('heroTryBtn');
const heroVideoBtn = document.getElementById('heroVideoBtn');
const demoFileInput = document.getElementById('demoFileInput');
const demoUploadBtn = document.getElementById('demoUploadBtn');
const demoDropZone = document.getElementById('demoDropZone');
const demoResults = document.getElementById('demoResults');
const demoPreview = document.getElementById('demoPreview');
const demoOcrOutput = document.getElementById('demoOcrOutput');
const demoConfidence = document.getElementById('demoConfidence');
const demoTime = document.getElementById('demoTime');
const demoWords = document.getElementById('demoWords');
const demoExportBtn = document.getElementById('demoExportBtn');
const ctaStartBtn = document.getElementById('ctaStartBtn');
const ctaDemoBtn = document.getElementById('ctaDemoBtn');
const videoModal = document.getElementById('videoModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const uploadAnotherBtn = document.getElementById('uploadAnotherBtn');

// State management
let currentFile = null;
let processingInProgress = false;

// Mobile Menu Toggle - Improved with class toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isExpanded = navLinks.classList.contains('active');
    mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    navLinks.setAttribute('aria-hidden', !isExpanded);
    
    // Update menu icon
    const menuIcon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && window.innerWidth <= 768) {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        }
    });
});

// Button Click Handlers
loginBtn.addEventListener('click', () => {
    showNotification('Login functionality would open a login modal. For demo purposes, this is a placeholder.', 'info');
});

startFreeBtn.addEventListener('click', () => {
    window.scrollTo({
        top: document.getElementById('demo').offsetTop - 100,
        behavior: 'smooth'
    });
});

heroTryBtn.addEventListener('click', () => {
    window.scrollTo({
        top: document.getElementById('demo').offsetTop - 100,
        behavior: 'smooth'
    });
});

heroVideoBtn.addEventListener('click', () => {
    videoModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

closeVideoModal.addEventListener('click', () => {
    videoModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        videoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.style.display === 'flex') {
        videoModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

ctaStartBtn.addEventListener('click', () => {
    showNotification('Starting free trial... This would redirect to signup page.', 'success');
});

ctaDemoBtn.addEventListener('click', () => {
    showNotification('Scheduling demo... This would open a calendar booking system.', 'info');
});

// Demo File Upload Functionality
demoUploadBtn.addEventListener('click', () => {
    if (!processingInProgress) {
        demoFileInput.click();
    }
});

demoFileInput.addEventListener('change', handleDemoFileUpload);

// Drag and Drop for Demo Area
let dragCounter = 0;

demoDropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!processingInProgress) {
        demoDropZone.classList.add('drag-over');
        demoDropZone.style.background = 'linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%)';
        demoDropZone.style.borderColor = '#3a56d4';
    }
});

demoDropZone.addEventListener('dragenter', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter++;
    if (!processingInProgress) {
        demoDropZone.classList.add('drag-over');
    }
});

demoDropZone.addEventListener('dragleave', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter--;
    if (dragCounter === 0 && !processingInProgress) {
        demoDropZone.classList.remove('drag-over');
        demoDropZone.style.background = 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)';
        demoDropZone.style.borderColor = '#4361ee';
    }
});

demoDropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter = 0;
    demoDropZone.classList.remove('drag-over');
    
    if (processingInProgress) return;
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleDemoFile(files[0]);
    }
});

function handleDemoFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
        handleDemoFile(file);
    }
}

function handleDemoFile(file) {
    if (processingInProgress) {
        showNotification('Please wait for current processing to complete.', 'warning');
        return;
    }
    
    const validation = validateFile(file);
    if (!validation.isValid) {
        showNotification(validation.message, 'error');
        return;
    }
    
    currentFile = file;
    processingInProgress = true;
    
    // Update UI for processing
    demoDropZone.innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-spinner fa-spin"></i>
        </div>
        <h3>Uploading ${file.name}...</h3>
        <p>Please wait while we process your document</p>
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
    `;
    
    // Simulate upload progress
    simulateUploadProgress(() => {
        // Show preview for images
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                demoPreview.src = e.target.result;
                demoPreview.style.display = 'block';
                processDemoFile(file);
            };
            reader.readAsDataURL(file);
        } else {
            // For PDFs, show a placeholder
            demoPreview.src = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
            demoPreview.style.display = 'block';
            processDemoFile(file);
        }
    });
}

function validateFile(file) {
    const validTypes = [
        'image/jpeg', 
        'image/jpg', 
        'image/png', 
        'image/tiff', 
        'image/tif',
        'application/pdf'
    ];
    
    const validExtensions = /\.(jpg|jpeg|png|tiff|tif|pdf)$/i;
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    // Check file type
    if (!validTypes.includes(file.type) && !validExtensions.test(file.name)) {
        return {
            isValid: false,
            message: 'Please upload a valid image or PDF file (JPG, PNG, TIFF, PDF).'
        };
    }
    
    // Check file size
    if (file.size > maxSize) {
        return {
            isValid: false,
            message: 'File size must be less than 10MB for the demo.'
        };
    }
    
    return { isValid: true };
}

function simulateUploadProgress(callback) {
    const progressFill = document.querySelector('.progress-fill');
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            callback();
        } else {
            width += 10;
            progressFill.style.width = width + '%';
        }
    }, 100);
}

function processDemoFile(file) {
    // Show loading state in results
    demoOcrOutput.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Processing document with AI...</p>
            <p class="processing-details">Analyzing handwriting patterns and historical context</p>
        </div>
    `;
    
    // Show results section with animation
    demoResults.style.display = 'block';
    demoResults.style.opacity = '0';
    demoResults.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        demoResults.style.opacity = '1';
        demoResults.style.transform = 'translateY(0)';
        demoResults.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }, 100);
    
    // Scroll to results
    setTimeout(() => {
        demoResults.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 600);
    
    // Simulate API call delay with realistic processing
    const processingTime = 2000 + Math.random() * 2000;
    
    setTimeout(() => {
        try {
            const simulatedResult = simulateOCRProcessing(file.name);
            displayDemoResults(simulatedResult);
        } catch (error) {
            console.error('Processing error:', error);
            showErrorState(file.name);
        } finally {
            processingInProgress = false;
        }
    }, processingTime);
}

function simulateOCRProcessing(filename) {
    // Enhanced simulated OCR results for demo
    const sampleTexts = [
        {
            title: "Historical Document Transcription",
            content: `Document Reference: 1847-03-12
Date: March 12, 1847
Location: Boston, Massachusetts

To whom it may concern,

This letter serves as official record of the agreement between Mr. William Hawthorne and myself regarding the property transaction at 24 Elm Street.

The terms agreed upon are as follows:
1. Total purchase price: $2,500
2. Payment in three installments
3. Property transfer to be completed by June 1, 1847

We hereby affix our signatures as binding agreement.

Signed,
__________________________
Jonathan Edwards

__________________________
William Hawthorne

Witnessed by:
__________________________
Elizabeth Montgomery`,
            type: "Legal Document"
        },
        {
            title: "Census Record - 1850",
            content: `Household of John Harrison
Springfield, Illinois

Residents:
1. John Harrison - Age 42 - Farmer - Born: Virginia
2. Mary Harrison - Age 38 - Wife - Born: Ohio
3. Thomas Harrison - Age 16 - Son - Student
4. Elizabeth Harrison - Age 14 - Daughter
5. William Harrison - Age 10 - Son
6. Sarah Harrison - Age 8 - Daughter
7. Margaret O'Connor - Age 65 - Mother-in-law

Property:
- 160 acres farmland
- 1 farmhouse
- 2 barns
- Livestock: 12 cattle, 8 horses, 40 chickens

Tax Assessment: $1,200`,
            type: "Census Record"
        },
        {
            title: "Ship Manifest - SS Atlantic",
            content: `Departure: Liverpool, April 15, 1849
Arrival: New York, May 20, 1849

Passenger List:
1. Patrick Murphy - Age 28 - Laborer - Ireland
2. Bridget Murphy - Age 25 - Wife - Ireland
3. Sean Murphy - Age 3 - Child - Ireland
4. Mary O'Brien - Age 22 - Servant - Ireland
5. Michael Sullivan - Age 30 - Carpenter - Ireland
6. Anna Schmidt - Age 26 - Seamstress - Germany
7. Hans Schmidt - Age 30 - Blacksmith - Germany

Remarks:
All passengers in good health.
Destination for all: New York City.
Paid passage in full.`,
            type: "Ship Manifest"
        },
        {
            title: "Civil War Letter",
            content: `Camp near Richmond, Virginia
December 15, 1862

My Dearest Mary,

The winter here is harsh and the conditions difficult. We have been encamped here for two weeks awaiting orders. The morale is low but we remain steadfast in our duty.

Please tell young William that his father thinks of him often. I have enclosed a small carving I made during the long nights. The food is scarce but we make do with what we have.

I pray this letter finds you in good health. Kiss the children for me.

Your loving husband,
Robert`,
            type: "Personal Letter"
        }
    ];
    
    const randomDoc = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    const wordCount = randomDoc.content.split(/\s+/).length;
    
    return {
        title: randomDoc.title,
        text: randomDoc.content,
        type: randomDoc.type,
        confidence: (85 + Math.random() * 15).toFixed(1),
        processingTime: (1.5 + Math.random() * 3).toFixed(1),
        wordCount: wordCount,
        filename: filename,
        date: new Date().toLocaleDateString()
    };
}

function displayDemoResults(result) {
    // Update OCR text with formatted output
    demoOcrOutput.innerHTML = `
        <div class="ocr-result-header">
            <h5>${result.title}</h5>
            <span class="document-type">${result.type}</span>
        </div>
        <div class="ocr-content">
            <pre>${result.text}</pre>
        </div>
        <div class="ocr-metadata">
            <p><i class="fas fa-calendar"></i> Processed on: ${result.date}</p>
            <p><i class="fas fa-file"></i> Original: ${result.filename}</p>
        </div>
    `;
    
    // Update statistics
    demoConfidence.textContent = `${result.confidence}%`;
    demoTime.textContent = `${result.processingTime}s`;
    demoWords.textContent = result.wordCount;
    
    // Update confidence color based on value
    const confidenceValue = parseFloat(result.confidence);
    if (confidenceValue >= 90) {
        demoConfidence.style.color = '#28a745';
    } else if (confidenceValue >= 80) {
        demoConfidence.style.color = '#ffc107';
    } else {
        demoConfidence.style.color = '#dc3545';
    }
    
    // Show success message in drop zone
    demoDropZone.innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-check-circle" style="color: #28a745;"></i>
        </div>
        <h3>AI Processing Complete!</h3>
        <p>${result.filename} processed with ${result.confidence}% confidence</p>
        <p class="file-info"><i class="fas fa-info-circle"></i> ${result.type} - ${result.wordCount} words extracted</p>
        <button class="btn-outline" id="uploadAnotherBtn">
            <i class="fas fa-plus"></i> Upload Another Document
        </button>
    `;
    
    // Add event listener for "Upload Another" button
    document.getElementById('uploadAnotherBtn').addEventListener('click', resetDemo);
    
    // Enable export button
    demoExportBtn.disabled = false;
    demoExportBtn.innerHTML = '<i class="fas fa-download"></i> Download Results';
}

function showErrorState(filename) {
    demoOcrOutput.innerHTML = `
        <div class="error">
            <i class="fas fa-exclamation-triangle"></i>
            <h5>Processing Error</h5>
            <p>Unable to process ${filename}. Please try again with a clearer image.</p>
            <button class="btn-outline" onclick="resetDemo()">
                <i class="fas fa-redo"></i> Try Again
            </button>
        </div>
    `;
    
    demoDropZone.innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-times-circle" style="color: #dc3545;"></i>
        </div>
        <h3>Processing Failed</h3>
        <p>Unable to process ${filename}</p>
        <button class="btn-primary" id="tryAgainBtn">
            <i class="fas fa-redo"></i> Try Another File
        </button>
    `;
    
    document.getElementById('tryAgainBtn').addEventListener('click', resetDemo);
    demoExportBtn.disabled = true;
}

function resetDemo() {
    demoDropZone.innerHTML = `
        <div class="upload-icon">
            <i class="fas fa-file-archive"></i>
        </div>
        <h3>Drop Historical Document Here</h3>
        <p>Supports JPG, PNG, TIFF, PDF up to 10MB</p>
        <button class="btn-primary" id="demoUploadBtn">
            <i class="fas fa-folder-open"></i> Choose File
        </button>
    `;
    
    // Reattach event listeners
    document.getElementById('demoUploadBtn').addEventListener('click', () => {
        demoFileInput.click();
    });
    
    demoPreview.style.display = 'none';
    demoResults.style.display = 'none';
    demoFileInput.value = '';
    currentFile = null;
    processingInProgress = false;
    
    // Reset export button
    demoExportBtn.disabled = false;
    demoExportBtn.innerHTML = '<i class="fas fa-download"></i> Download Results';
}

// Export Button
demoExportBtn.addEventListener('click', () => {
    const text = demoOcrOutput.textContent;
    if (!text || text.includes('Processing') || text.includes('Error')) {
        showNotification('Please process a document first.', 'warning');
        return;
    }
    
    const exportContent = `
SCRIPTURA AI - OCR RESULTS
============================
${document.querySelector('.ocr-result-header h5')?.textContent || 'Extracted Text'}
${document.querySelector('.ocr-result-header .document-type')?.textContent || ''}

${text}

---
Confidence: ${demoConfidence.textContent}
Processing Time: ${demoTime.textContent}
Words: ${demoWords.textContent}
Exported: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scriptura_ai_export_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Text file exported successfully!', 'success');
});

// Navbar scroll effect with debounce
let scrollTimeout;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    // Add scroll class for styling
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Debounce the shadow and padding changes
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '15px 5%';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '20px 5%';
        }
    }, 10);
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        clearTimeout(autoRemove);
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Scriptura AI Frontend loaded successfully');
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 3000;
            transform: translateX(150%);
            transition: transform 0.3s ease;
            max-width: 400px;
        }
        .notification.show {
            transform: translateX(0);
        }
        .notification-success {
            border-left: 4px solid #28a745;
        }
        .notification-error {
            border-left: 4px solid #dc3545;
        }
        .notification-warning {
            border-left: 4px solid #ffc107;
        }
        .notification-info {
            border-left: 4px solid #4361ee;
        }
        .notification i:first-child {
            font-size: 1.2rem;
        }
        .notification-success i:first-child {
            color: #28a745;
        }
        .notification-error i:first-child {
            color: #dc3545;
        }
        .notification-warning i:first-child {
            color: #ffc107;
        }
        .notification-info i:first-child {
            color: #4361ee;
        }
        .notification-close {
            background: none;
            border: none;
            color: #666;
            cursor: pointer;
            margin-left: auto;
        }
        .notification-close:hover {
            color: #333;
        }
        .progress-bar {
            width: 100%;
            height: 6px;
            background: #e9ecef;
            border-radius: 3px;
            margin-top: 15px;
            overflow: hidden;
        }
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #4361ee, #7209b7);
            width: 0%;
            transition: width 0.3s ease;
        }
        .ocr-result-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid #dee2e6;
        }
        .document-type {
            background: #e9ecef;
            padding: 3px 10px;
            border-radius: 15px;
            font-size: 0.8rem;
            color: #666;
        }
        .ocr-content {
            max-height: 300px;
            overflow-y: auto;
            padding: 10px;
        }
        .ocr-metadata {
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid #dee2e6;
            font-size: 0.9rem;
            color: #666;
        }
        .ocr-metadata i {
            margin-right: 5px;
        }
        .processing-details {
            font-size: 0.9rem;
            color: #666;
            margin-top: 10px;
        }
        .file-info {
            font-size: 0.9rem;
            color: #666;
            margin: 10px 0;
        }
        .file-info i {
            margin-right: 5px;
        }
        .navbar.scrolled {
            backdrop-filter: blur(10px);
            background: rgba(255, 255, 255, 0.95);
        }
        @media (max-width: 768px) {
            .notification {
                top: 10px;
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize tooltips
    initializeTooltips();
});

function initializeTooltips() {
    // Add title attributes for better UX
    const elements = [
        { selector: '#heroTryBtn', text: 'Try our free demo with sample documents' },
        { selector: '#heroVideoBtn', text: 'Watch how Scriptura AI works' },
        { selector: '#demoUploadBtn', text: 'Upload JPG, PNG, TIFF, or PDF files' },
        { selector: '#demoExportBtn', text: 'Download extracted text as .txt file' }
    ];
    
    elements.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element) {
            element.setAttribute('title', item.text);
        }
    });
}

// Window resize handler
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        const menuIcon = mobileMenuBtn.querySelector('i');
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});

// Add CSS for active states
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .btn-primary:active, .btn-outline:active {
            transform: translateY(0);
        }
        .demo-upload-area:active {
            transform: scale(0.99);
        }
        .feature-card:active {
            transform: translateY(-5px);
        }
    </style>
`);