// Utility functions
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function calculateCompressionRatio(originalSize, convertedSize) {
  return ((originalSize - convertedSize) / originalSize) * 100;
}

function isImageFile(file) {
  const supportedFormats = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/bmp',
    'image/tiff',
    'image/webp'
  ];
  return supportedFormats.includes(file.type);
}

function validateFile(file) {
  if (!isImageFile(file)) {
    return {
      isValid: false,
      error: 'File is not a supported image format. Please upload JPG, PNG, BMP, TIFF, or WebP files.'
    };
  }

  if (file.size > 50 * 1024 * 1024) { // 50MB limit
    return {
      isValid: false,
      error: 'File size is too large. Please upload files smaller than 50MB.'
    };
  }

  return { isValid: true };
}

// Main application
class EasyWebPConverter {
  constructor() {
    this.selectedFiles = [];
    this.convertedImages = [];
    this.conversionOptions = {
      quality: 0.8,
      maxWidth: 1920,
      maxHeight: 1080,
      maintainAspectRatio: true
    };
    
    this.initElements();
    this.bindEvents();
    this.initTerminal();
  }
  
  initElements() {
    // Terminal elements
    this.terminalOutput = document.getElementById('terminalOutput');
    this.terminalInput = document.getElementById('terminalInput');
    
    // App elements
    this.appContainer = document.getElementById('appContainer');
    this.uploadArea = document.getElementById('uploadArea');
    this.fileInput = document.getElementById('fileInput');
    this.selectFilesBtn = document.getElementById('selectFilesBtn');
    this.selectedFilesContainer = document.getElementById('selectedFiles');
    this.filesList = document.getElementById('filesList');
    this.fileCount = document.getElementById('fileCount');
    this.clearAllBtn = document.getElementById('clearAllBtn');
    this.conversionSettings = document.getElementById('conversionSettings');
    this.toggleSettings = document.getElementById('toggleSettings');
    this.settingsContent = document.getElementById('settingsContent');
    this.convertButtonContainer = document.getElementById('convertButtonContainer');
    this.convertBtn = document.getElementById('convertBtn');
    this.resultsSection = document.getElementById('resultsSection');
    this.filesConverted = document.getElementById('filesConverted');
    this.spaceSaved = document.getElementById('spaceSaved');
    this.avgCompression = document.getElementById('avgCompression');
    this.downloadAllBtn = document.getElementById('downloadAllBtn');
    this.convertMoreBtn = document.getElementById('convertMoreBtn');
    this.detailsList = document.getElementById('detailsList');
    
    // Settings elements
    this.qualitySlider = document.getElementById('quality');
    this.qualityValue = document.getElementById('qualityValue');
    this.maxWidthSlider = document.getElementById('maxWidth');
    this.maxWidthValue = document.getElementById('maxWidthValue');
    this.maxHeightSlider = document.getElementById('maxHeight');
    this.maxHeightValue = document.getElementById('maxHeightValue');
    this.maintainAspectRatio = document.getElementById('maintainAspectRatio');
    this.resetSettings = document.getElementById('resetSettings');
  }
  
  bindEvents() {
    // Terminal events
    this.terminalInput.addEventListener('keydown', (e) => this.handleTerminalInput(e));
    
    // File selection events
    this.uploadArea.addEventListener('click', () => this.fileInput.click());
    this.selectFilesBtn.addEventListener('click', () => this.fileInput.click());
    this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
    
    // Drag and drop events
    this.uploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.uploadArea.classList.add('drag-over');
    });
    
    this.uploadArea.addEventListener('dragleave', () => {
      this.uploadArea.classList.remove('drag-over');
    });
    
    this.uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      this.uploadArea.classList.remove('drag-over');
      if (e.dataTransfer.files.length) {
        this.handleFiles(e.dataTransfer.files);
      }
    });
    
    // File management events
    this.clearAllBtn.addEventListener('click', () => this.clearAllFiles());
    
    // Settings events
    this.toggleSettings.addEventListener('click', () => this.toggleSettingsVisibility());
    this.qualitySlider.addEventListener('input', () => this.updateQuality());
    this.maxWidthSlider.addEventListener('input', () => this.updateMaxWidth());
    this.maxHeightSlider.addEventListener('input', () => this.updateMaxHeight());
    this.maintainAspectRatio.addEventListener('change', () => this.updateAspectRatio());
    this.resetSettings.addEventListener('click', () => this.resetToDefaults());
    
    // Conversion events
    this.convertBtn.addEventListener('click', () => this.convertImages());
    
    // Results events
    this.downloadAllBtn.addEventListener('click', () => this.downloadAll());
    this.convertMoreBtn.addEventListener('click', () => this.convertMore());
  }
  
  initTerminal() {
    setTimeout(() => {
      this.terminalOutput.innerHTML += `
        <div class="terminal-line">$ Initializing EasyWebP Converter...</div>
        <div class="terminal-line">$ Loading modules: <span class="terminal-green">[OK]</span></div>
        <div class="terminal-line">$ Starting services: <span class="terminal-green">[OK]</span></div>
        <div class="terminal-line">$ System ready. Type <span class="terminal-command">start</span> to begin.</div>
        <div class="terminal-line">> <span class="terminal-cursor"></span></div>
      `;
      this.scrollToBottom();
    }, 1000);
  }
  
  handleTerminalInput(e) {
    if (e.key === 'Enter') {
      const command = this.terminalInput.value.trim();
      this.terminalInput.value = '';
      
      // Remove cursor
      const cursor = this.terminalOutput.querySelector('.terminal-cursor');
      if (cursor) cursor.remove();
      
      // Add command to output
      this.terminalOutput.innerHTML += `<div class="terminal-line">$ ${command}</div>`;
      
      // Process command
      this.processTerminalCommand(command);
      
      // Add new prompt
      this.terminalOutput.innerHTML += `<div class="terminal-line">> <span class="terminal-cursor"></span></div>`;
      this.scrollToBottom();
    }
  }
  
  processTerminalCommand(command) {
    switch (command.toLowerCase()) {
      case 'help':
        this.terminalOutput.innerHTML += `
          <div class="terminal-line">Available commands:</div>
          <div class="terminal-line">  <span class="terminal-command">start</span> - Start the EasyWebP Converter</div>
          <div class="terminal-line">  <span class="terminal-command">help</span> - Show this help message</div>
          <div class="terminal-line">  <span class="terminal-command">clear</span> - Clear the terminal</div>
          <div class="terminal-line">  <span class="terminal-command">exit</span> - Exit the terminal</div>
        `;
        break;
        
      case 'start':
        this.startApp();
        break;
        
      case 'clear':
        this.terminalOutput.innerHTML = '<div class="terminal-line">> <span class="terminal-cursor"></span></div>';
        break;
        
      case 'exit':
        this.terminalOutput.innerHTML += `<div class="terminal-line">Goodbye!</div>`;
        setTimeout(() => {
          this.terminalOutput.innerHTML = '<div class="terminal-line">> <span class="terminal-cursor"></span></div>';
        }, 1000);
        break;
        
      default:
        this.terminalOutput.innerHTML += `<div class="terminal-line"><span class="terminal-red">Error:</span> Command not found: ${command}</div>`;
        this.terminalOutput.innerHTML += `<div class="terminal-line">Type <span class="terminal-command">help</span> for available commands</div>`;
    }
  }
  
  scrollToBottom() {
    this.terminalOutput.scrollTop = this.terminalOutput.scrollHeight;
  }
  
  startApp() {
    // Animate transition from terminal to app
    document.querySelector('.terminal-container').style.opacity = '0';
    setTimeout(() => {
      document.querySelector('.terminal-container').classList.add('hidden');
      this.appContainer.classList.remove('hidden');
      this.appContainer.style.opacity = '0';
      this.appContainer.style.transform = 'translateY(20px)';
      
      // Animate app entrance
      setTimeout(() => {
        this.appContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        this.appContainer.style.opacity = '1';
        this.appContainer.style.transform = 'translateY(0)';
      }, 50);
    }, 500);
  }
  
  handleFileSelect(e) {
    this.handleFiles(e.target.files);
  }
  
  handleFiles(files) {
    const newErrors = [];
    const validFiles = [];
    
    // Validate files
    Array.from(files).forEach(file => {
      const validation = validateFile(file);
      if (validation.isValid) {
        validFiles.push(file);
      } else {
        newErrors.push(`${file.name}: ${validation.error}`);
      }
    });
    
    // Add valid files to selected files
    this.selectedFiles = [...this.selectedFiles, ...validFiles];
    
    // Display errors if any
    if (newErrors.length > 0) {
      alert('Some files could not be added:\n' + newErrors.join('\n'));
    }
    
    // Update UI
    this.updateFileList();
    this.updateConversionInterface();
  }
  
  updateFileList() {
    // Clear current list
    this.filesList.innerHTML = '';
    
    // Update file count
    this.fileCount.textContent = this.selectedFiles.length;
    
    // Add files to list
    this.selectedFiles.forEach((file, index) => {
      const fileItem = document.createElement('div');
      fileItem.className = 'file-item';
      fileItem.innerHTML = `
        <div class="file-info">
          <svg class="file-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
          <div class="file-details">
            <div class="file-name">${file.name}</div>
            <div class="file-size">${formatFileSize(file.size)}</div>
          </div>
        </div>
        <button class="remove-file" data-index="${index}">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      `;
      
      this.filesList.appendChild(fileItem);
    });
    
    // Bind remove events
    document.querySelectorAll('.remove-file').forEach(button => {
      button.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.getAttribute('data-index'));
        this.removeFile(index);
      });
    });
  }
  
  removeFile(index) {
    this.selectedFiles.splice(index, 1);
    this.updateFileList();
    this.updateConversionInterface();
  }
  
  clearAllFiles() {
    this.selectedFiles = [];
    this.updateFileList();
    this.updateConversionInterface();
  }
  
  updateConversionInterface() {
    if (this.selectedFiles.length > 0) {
      this.selectedFilesContainer.classList.remove('hidden');
      this.conversionSettings.classList.remove('hidden');
      this.convertButtonContainer.classList.remove('hidden');
    } else {
      this.selectedFilesContainer.classList.add('hidden');
      this.conversionSettings.classList.add('hidden');
      this.convertButtonContainer.classList.add('hidden');
    }
  }
  
  toggleSettingsVisibility() {
    const isHidden = this.settingsContent.classList.contains('hidden');
    if (isHidden) {
      this.settingsContent.classList.remove('hidden');
      this.toggleSettings.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      `;
    } else {
      this.settingsContent.classList.add('hidden');
      this.toggleSettings.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      `;
    }
  }
  
  updateQuality() {
    this.conversionOptions.quality = this.qualitySlider.value / 100;
    this.qualityValue.textContent = `${this.qualitySlider.value}%`;
  }
  
  updateMaxWidth() {
    this.conversionOptions.maxWidth = parseInt(this.maxWidthSlider.value);
    this.maxWidthValue.textContent = `${this.maxWidthSlider.value}px`;
  }
  
  updateMaxHeight() {
    this.conversionOptions.maxHeight = parseInt(this.maxHeightSlider.value);
    this.maxHeightValue.textContent = `${this.maxHeightSlider.value}px`;
  }
  
  updateAspectRatio() {
    this.conversionOptions.maintainAspectRatio = this.maintainAspectRatio.checked;
  }
  
  resetToDefaults() {
    this.conversionOptions = {
      quality: 0.8,
      maxWidth: 1920,
      maxHeight: 1080,
      maintainAspectRatio: true
    };
    
    // Update UI to match defaults
    this.qualitySlider.value = 80;
    this.qualityValue.textContent = '80%';
    
    this.maxWidthSlider.value = 1920;
    this.maxWidthValue.textContent = '1920px';
    
    this.maxHeightSlider.value = 1080;
    this.maxHeightValue.textContent = '1080px';
    
    this.maintainAspectRatio.checked = true;
  }
  
  async convertImages() {
    if (this.selectedFiles.length === 0) return;
    
    // Show loading state
    const buttonText = this.convertBtn.querySelector('.button-text');
    const spinner = this.convertBtn.querySelector('.spinner');
    buttonText.textContent = 'Converting...';
    spinner.classList.remove('hidden');
    this.convertBtn.disabled = true;
    
    try {
      // Convert each image
      this.convertedImages = [];
      for (const file of this.selectedFiles) {
        const converted = await this.convertImageToWebP(file);
        this.convertedImages.push(converted);
      }
      
      // Show results
      this.showResults();
    } catch (error) {
      console.error('Conversion failed:', error);
      alert('Conversion failed. Please try again.');
    } finally {
      // Reset button
      buttonText.textContent = 'Convert to WebP';
      spinner.classList.add('hidden');
      this.convertBtn.disabled = false;
    }
  }
  
  async convertImageToWebP(file) {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        try {
          // Calculate new dimensions
          let { width, height } = img;
          
          if (this.conversionOptions.maintainAspectRatio) {
            const maxWidth = this.conversionOptions.maxWidth;
            const maxHeight = this.conversionOptions.maxHeight;
            
            if (width > maxWidth || height > maxHeight) {
              const ratio = Math.min(maxWidth / width, maxHeight / height);
              width = Math.floor(width * ratio);
              height = Math.floor(height * ratio);
            }
          } else {
            width = Math.min(width, this.conversionOptions.maxWidth);
            height = Math.min(height, this.conversionOptions.maxHeight);
          }
          
          // Set canvas dimensions
          canvas.width = width;
          canvas.height = height;
          
          // Draw image on canvas
          ctx.drawImage(img, 0, 0, width, height);
          
          // Convert to WebP
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Failed to create WebP blob'));
                return;
              }
              
              // Generate new filename
              const originalName = file.name;
              const nameWithoutExtension = originalName.substring(0, originalName.lastIndexOf('.'));
              const fileName = `${nameWithoutExtension}.webp`;
              
              const originalSize = file.size;
              const convertedSize = blob.size;
              const compressionRatio = calculateCompressionRatio(originalSize, convertedSize);
              
              resolve({
                originalFile: file,
                convertedBlob: blob,
                originalSize,
                convertedSize,
                compressionRatio,
                fileName
              });
            },
            'image/webp',
            this.conversionOptions.quality
          );
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      // Load the image
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
      };
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      reader.readAsDataURL(file);
    });
  }
  
  showResults() {
    // Calculate summary statistics
    const totalOriginalSize = this.convertedImages.reduce((sum, img) => sum + img.originalSize, 0);
    const totalConvertedSize = this.convertedImages.reduce((sum, img) => sum + img.convertedSize, 0);
    const totalSavings = totalOriginalSize - totalConvertedSize;
    const averageCompressionRatio = this.convertedImages.reduce((sum, img) => sum + img.compressionRatio, 0) / this.convertedImages.length;
    
    // Update summary
    this.filesConverted.textContent = this.convertedImages.length;
    this.spaceSaved.textContent = formatFileSize(totalSavings);
    this.avgCompression.textContent = `${Math.round(averageCompressionRatio)}%`;
    
    // Populate details list
    this.detailsList.innerHTML = '';
    this.convertedImages.forEach((image, index) => {
      const detailItem = document.createElement('div');
      detailItem.className = 'detail-item';
      detailItem.innerHTML = `
        <div class="detail-info">
          <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
          <div class="detail-text">
            <div class="detail-name">${image.fileName}</div>
            <div class="detail-stats">
              <span>${formatFileSize(image.originalSize)} → ${formatFileSize(image.convertedSize)}</span>
              <span class="compression-percent">-${Math.round(image.compressionRatio)}%</span>
            </div>
          </div>
        </div>
        <div class="detail-actions">
          <button class="terminal-button secondary" data-index="${index}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </button>
        </div>
      `;
      
      this.detailsList.appendChild(detailItem);
    });
    
    // Bind download events
    document.querySelectorAll('.detail-actions .terminal-button').forEach((button, index) => {
      button.addEventListener('click', () => {
        this.downloadSingle(this.convertedImages[index]);
      });
    });
    
    // Show results section
    this.resultsSection.classList.remove('hidden');
    
    // Scroll to results
    this.resultsSection.scrollIntoView({ behavior: 'smooth' });
  }
  
  downloadSingle(convertedImage) {
    const url = URL.createObjectURL(convertedImage.convertedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = convertedImage.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  
  downloadAll() {
    if (this.convertedImages.length === 1) {
      this.downloadSingle(this.convertedImages[0]);
      return;
    }
    
    // Create a ZIP-like experience using multiple downloads
    this.convertedImages.forEach((image, index) => {
      setTimeout(() => {
        this.downloadSingle(image);
      }, index * 500); // Stagger downloads
    });
  }
  
  convertMore() {
    // Hide results and show conversion interface
    this.resultsSection.classList.add('hidden');
    this.selectedFiles = [];
    this.convertedImages = [];
    this.updateFileList();
    this.updateConversionInterface();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new EasyWebPConverter();
});