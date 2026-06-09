import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, FileText, Trash2, ShieldCheck, AlertCircle, RefreshCw } from 'lucide-react';

const LOADING_STEPS = [
  "Reading file content...",
  "Extracting text headers...",
  "Validating format structure...",
  "Running ATS compliance scans...",
  "Querying AI Recruiter agent...",
  "Assessing industry strengths & weaknesses...",
  "Curating personalized HR questions...",
  "Drafting custom technical coding scenarios...",
  "Finalizing comprehensive audit dashboard..."
];

export default function Analyzer({ onAnalysisSuccess, addToast }) {
  const [file, setFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("");
  
  const fileInputRef = useRef(null);
  const loadingIntervalRef = useRef(null);
  const textIntervalRef = useRef(null);

  // Rotate loading text and simulate progress increment
  useEffect(() => {
    if (isLoading) {
      setProgress(0);
      let stepIndex = 0;
      setLoadingText(LOADING_STEPS[0]);

      // Progress bar simulation
      loadingIntervalRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) return prev; // Hold at 95% until complete
          return prev + Math.floor(Math.random() * 5) + 2;
        });
      }, 300);

      // Status text rotator
      textIntervalRef.current = setInterval(() => {
        stepIndex = (stepIndex + 1) % LOADING_STEPS.length;
        setLoadingText(LOADING_STEPS[stepIndex]);
      }, 2000);
    } else {
      clearInterval(loadingIntervalRef.current);
      clearInterval(textIntervalRef.current);
    }

    return () => {
      clearInterval(loadingIntervalRef.current);
      clearInterval(textIntervalRef.current);
    };
  }, [isLoading]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;

    const extension = selectedFile.name.split('.').pop().toLowerCase();
    const allowedExtensions = ['pdf', 'docx', 'txt'];

    if (!allowedExtensions.includes(extension)) {
      addToast('error', `Unsupported file type: .${extension}. Please upload a PDF, DOCX, or TXT file.`);
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      addToast('error', 'File is too large. Maximum allowed size is 10MB.');
      return;
    }

    setFile(selectedFile);
    addToast('success', `File "${selectedFile.name}" selected successfully.`);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleRemoveFile = (e) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleUploadAndAnalyze = async () => {
    if (!file) {
      addToast('error', 'Please select a resume file first.');
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8080/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errorMsg = "An error occurred while uploading your resume.";
        try {
          const errorData = await response.json();
          errorMsg = errorData.message || errorMsg;
        } catch (e) {
          // ignore, use fallback error message
        }
        throw new Error(errorMsg);
      }

      const result = await response.json();
      setProgress(100);
      
      // Delay transitioning slightly so user sees 100% completion
      setTimeout(() => {
        setIsLoading(false);
        onAnalysisSuccess(result, file.name);
        addToast('success', 'Resume analyzed successfully!');
      }, 500);

    } catch (error) {
      setIsLoading(false);
      addToast('error', error.message || 'Connection failed. Ensure the backend server is running on port 8080.');
    }
  };

  const formatBytes = (bytes, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <section className="analyzer-section animate-fade-in">
      <div className="container">
        <div className="section-header">
          <h2>Resume Analyzer</h2>
          <p>Get instant feedback, scoring, and interview training scenarios from advanced AI.</p>
        </div>

        {isLoading ? (
          <div className="upload-card">
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <h3 className="loading-title">Analyzing Resume</h3>
              <p className="loading-subtitle">{loadingText}</p>
              
              <div className="progress-bar-wrapper">
                <div 
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {progress}% Complete
              </p>
            </div>
          </div>
        ) : (
          <div className="upload-card">
            <div 
              className={`dropzone ${isDragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={triggerFileInput}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden-file-input" 
                style={{ display: 'none' }}
                onChange={handleFileChange}
                accept=".pdf,.docx,.txt"
              />
              
              <div className="dropzone-icon">
                <UploadCloud size={32} />
              </div>
              
              <div className="dropzone-text">
                <h4>Drag and drop your resume here</h4>
                <p>Supports PDF, DOCX, and TXT files up to 10MB</p>
              </div>
              
              <button 
                type="button" 
                className="btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '0.85rem', marginTop: '8px' }}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerFileInput();
                }}
              >
                Browse Files
              </button>
            </div>

            {file && (
              <div className="file-preview animate-fade-in">
                <div className="file-info">
                  <FileText size={24} style={{ color: 'var(--accent)' }} />
                  <div>
                    <div className="file-name" title={file.name}>{file.name}</div>
                    <div className="file-size">{formatBytes(file.size)}</div>
                  </div>
                </div>
                <button 
                  className="remove-file-btn" 
                  onClick={handleRemoveFile}
                  title="Remove file"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            )}

            <button 
              className="btn-primary analyze-action-btn"
              disabled={!file}
              onClick={handleUploadAndAnalyze}
              style={{ opacity: file ? 1 : 0.6, cursor: file ? 'pointer' : 'not-allowed' }}
            >
              <RefreshCw size={18} className={file ? "" : "spin-animation"} />
              Analyze Resume
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
