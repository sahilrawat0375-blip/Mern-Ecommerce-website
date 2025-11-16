import React, { useState, useRef } from 'react';
import './SkinAnalysis.css';

const SkinAnalysis = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleStartAnalysis = () => {
    if (selectedImage) {
      // TODO: Implement analysis logic here
      alert('Starting analysis with image: ' + selectedImage.name);
    } else {
      alert('Please upload an image first');
    }
  };

  return (
    <div className="skin-analysis-container">
      <header className="analysis-header">
        <div className="logo">DERMI AI</div>
        <nav className="nav-menu">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="#disease-library">Disease Library</a>
          <a href="/contactus">Contact</a>
          <button className="learn-more-btn">Learn More</button>
        </nav>
      </header>

      <main className="analysis-main">
        <h1 className="main-title">AI-Powered Skin Health Prediction</h1>
        <p className="subtitle">Upload a photo of the skin area to analyze</p>

        <div
          className={`upload-area ${isDragging ? 'dragging' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="upload-content">
            <div className="upload-left">
              <div className="cloud-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M7 16a4 4 0 0 1-.88-7.903A5 5 0 1 1 15.9 6L16 6a5 5 0 0 1 1 9.9M12 12v9m0 0l-3-3m3 3l3-3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="drag-text">Drag and drop an image here</p>
              <button className="browse-btn" onClick={handleBrowseClick}>
                Browse File
              </button>
              <p className="recommendation">Recommended: Close-up photo in Jffa PNG format</p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                style={{ display: 'none' }}
              />
            </div>

            <div className="upload-right">
              <div className="preview-frame">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="preview-image" />
                ) : (
                  <div className="placeholder-image">
                    <svg width="120" height="180" viewBox="0 0 120 180" fill="none">
                      <rect x="10" y="10" width="100" height="160" rx="15" fill="#E8F1FF" stroke="#4A90E2" strokeWidth="3"/>
                      <circle cx="60" cy="50" r="20" fill="#4A90E2"/>
                      <path d="M40 50 Q40 30 60 30 Q80 30 80 50" stroke="#2C5AA0" strokeWidth="2" fill="none"/>
                      <circle cx="50" cy="45" r="3" fill="#2C5AA0"/>
                      <circle cx="70" cy="45" r="3" fill="#2C5AA0"/>
                      <path d="M50 55 Q60 60 70 55" stroke="#2C5AA0" strokeWidth="2" fill="none"/>
                      <ellipse cx="60" cy="90" rx="25" ry="35" fill="#FFD4B8"/>
                      <path d="M35 90 L35 140 Q35 150 45 150 L75 150 Q85 150 85 140 L85 90" fill="#4A90E2"/>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button className="start-analysis-btn" onClick={handleStartAnalysis}>
          Start Analysis
        </button>
      </main>
    </div>
  );
};

export default SkinAnalysis;
