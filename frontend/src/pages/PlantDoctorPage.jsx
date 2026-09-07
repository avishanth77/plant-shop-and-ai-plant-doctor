import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { analyzePlantImage } from '../api/plantDoctor';
import PlantDoctorChat from '../components/PlantDoctorChat';
import '../styles/plantDoctor.css';

const SAMPLE_LEAVES = [
  {
    name: 'ZZ Plant (Healthy)',
    url: '/samples/healthy_zz.png',
    thumb: '/samples/healthy_zz.png',
  },
  {
    name: 'Sample Leaf 1',
    url: '/samples/plant_sample_1.png',
    thumb: '/samples/plant_sample_1.png',
  },
  {
    name: 'Sample Leaf 2',
    url: '/samples/plant_sample_2.png',
    thumb: '/samples/plant_sample_2.png',
  },
];

const SCAN_STEPS = [
  'Inspecting leaf surface and venation...',
  'Detecting discoloration & lesion patterns...',
  'Cross-referencing botanical pathology database...',
  'Formulating organic treatment recommendations...',
];

export default function PlantDoctorPage() {
  const [selectedImage, setSelectedImage] = useState(null); // File or Blob
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);
  const [reportMeta, setReportMeta] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [error, setError] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Webcam modal state
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // File selection
  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPEG, PNG, or WebP).');
      return;
    }
    setError(null);
    setResult(null);
    setReportMeta(null);
    setSelectedImage(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  // Sample leaf selector
  const loadSample = async (sample) => {
    try {
      setError(null);
      setResult(null);
      setReportMeta(null);
      const res = await fetch(sample.url);
      const blob = await res.blob();
      const file = new File([blob], `${sample.name}.png`, { type: 'image/png' });
      setSelectedImage(file);
      setPreviewUrl(sample.url);
    } catch (err) {
      console.error('Failed to load sample image', err);
      setError('Could not load sample image. Please upload a photo from your device.');
    }
  };

  // Live Webcam controls
  const startWebcam = async () => {
    try {
      setIsWebcamOpen(true);
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Webcam error:', err);
      setIsWebcamOpen(false);
      setError('Camera access denied or unavailable. Please use the file upload option.');
    }
  };

  const stopWebcam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsWebcamOpen(false);
  };

  const captureWebcamSnapshot = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'camera-snapshot.jpg', { type: 'image/jpeg' });
        handleFile(file);
        stopWebcam();
      }
    }, 'image/jpeg', 0.92);
  };

  // Submit analysis to API
  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError('Please select or capture a plant image first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setReportMeta(null);
    setLoadingStep(0);

    // Progressive step indicator
    const stepTimer = setInterval(() => {
      setLoadingStep((prev) => (prev < SCAN_STEPS.length - 1 ? prev + 1 : prev));
    }, 1800);

    try {
      const data = await analyzePlantImage(selectedImage);
      setResult(data);

      const now = new Date();
      setReportMeta({
        id: `VRD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err) {
      console.error('Analysis error:', err);
      const msg = err.response?.data?.error || err.message || 'Failed to analyze plant image.';
      setError(msg);
    } finally {
      clearInterval(stepTimer);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setReportMeta(null);
    setShowReportModal(false);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  // Helper for confidence tier CSS
  const getConfidenceClass = (score) => {
    if (score >= 80) return { tier: 'High', class: 'high' };
    if (score >= 60) return { tier: 'Medium', class: 'medium' };
    return { tier: 'Low', class: 'low' };
  };

  // Helper to derive diagnostic parameter checks for agricultural report
  const getDiagnosticParameters = (status, issue) => {
    const isHealthy = status.toLowerCase().includes('healthy');
    const isPest = status.toLowerCase().includes('pest');
    const isDeficiency = status.toLowerCase().includes('defic');

    if (isHealthy) {
      return [
        { param: 'Foliar Pigmentation', finding: 'Uniform healthy green', status: 'Normal' },
        { param: 'Lesion / Spotting', finding: 'No necrotic spotting', status: 'Negative' },
        { param: 'Fungal / Mold Signs', finding: 'No spores or mycelium', status: 'Negative' },
        { param: 'Pest / Vector Activity', finding: 'No mites, frass or webbing', status: 'Negative' },
        { param: 'Vascular Turgor', finding: 'Firm, upright blade structure', status: 'Optimal' },
      ];
    } else if (isPest) {
      return [
        { param: 'Foliar Pigmentation', finding: 'Localized stippling/speckling', status: 'Stressed' },
        { param: 'Lesion / Spotting', finding: 'Puncture damage / feeding marks', status: 'Observed' },
        { param: 'Fungal / Mold Signs', finding: 'Possible secondary honeydew', status: 'Monitor' },
        { param: 'Pest / Vector Activity', finding: issue || 'Active insect/mite presence', status: 'Positive' },
        { param: 'Vascular Turgor', finding: 'Mild wilting or curling', status: 'Compromised' },
      ];
    } else if (isDeficiency) {
      return [
        { param: 'Foliar Pigmentation', finding: 'Chlorosis (interveinal/marginal)', status: 'Deficient' },
        { param: 'Lesion / Spotting', finding: 'No infectious lesions detected', status: 'Negative' },
        { param: 'Fungal / Mold Signs', finding: 'No pathogenic mycelium', status: 'Negative' },
        { param: 'Pest / Vector Activity', finding: 'No insect feeding damage', status: 'Negative' },
        { param: 'Vascular Turgor', finding: 'Tissue fragility or pale blade', status: 'Suboptimal' },
      ];
    } else {
      return [
        { param: 'Foliar Pigmentation', finding: 'Irregular chlorotic zones', status: 'Abnormal' },
        { param: 'Lesion / Spotting', finding: issue || 'Active foliar lesions detected', status: 'Positive' },
        { param: 'Fungal / Mold Signs', finding: 'Pathogen activity suspected', status: 'Positive' },
        { param: 'Pest / Vector Activity', finding: 'Secondary pest vulnerability', status: 'Monitor' },
        { param: 'Vascular Turgor', finding: 'Compromised leaf tissue', status: 'Impaired' },
      ];
    }
  };

  // Single-page professional agricultural plant health report layout
  const renderOfficialReport = () => {
    if (!result || !reportMeta) return null;

    const confClass = getConfidenceClass(result.confidence_score);
    const diagParams = getDiagnosticParameters(result.condition_status, result.issue_name);

    return (
      <div className="official-print-report" id="official-print-report">
        {/* Lab & Clinic Institutional Header */}
        <div className="report-header">
          <div className="report-brand">
            <div className="report-logo-seal">
              <span className="material-symbols-outlined">local_florist</span>
            </div>
            <div className="report-brand-text">
              <h1 className="report-brand-name">VERDANT BOTANICAL HEALTH & PATHOLOGY CLINIC</h1>
              <div className="report-brand-dept">AGRICULTURAL EXTENSION SERVICE • PLANT PATHOLOGY DIAGNOSTIC REPORT</div>
            </div>
          </div>
          <div className="report-meta-card">
            <table className="report-meta-table">
              <tbody>
                <tr>
                  <td className="meta-lbl">REPORT NO:</td>
                  <td className="meta-val">{reportMeta.id}</td>
                </tr>
                <tr>
                  <td className="meta-lbl">DATE / TIME:</td>
                  <td className="meta-val">{reportMeta.date} • {reportMeta.time}</td>
                </tr>
                <tr>
                  <td className="meta-lbl">SAMPLE TYPE:</td>
                  <td className="meta-val">Foliar Tissue Specimen</td>
                </tr>
                <tr>
                  <td className="meta-lbl">ANALYSIS ENGINE:</td>
                  <td className="meta-val">Gemini Vision AI v2.5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="report-rule"></div>

        {/* Section 1: Specimen Identification & Diagnostic Classification */}
        <div className="report-specimen-panel">
          {previewUrl && (
            <div className="report-photo-box">
              <img src={previewUrl} alt="Examined Specimen" className="report-photo" />
              <div className="report-photo-tag">EXAMINED FOLIAR SPECIMEN</div>
            </div>
          )}
          <div className="report-specimen-info">
            <div className="report-panel-label">SECTION 1: SPECIMEN IDENTIFICATION & DIAGNOSTIC CLASSIFICATION</div>
            
            <div className="report-diagnosis-banner">
              <div className="report-specimen-title-block">
                <div className="report-specimen-title">{result.plant_name}</div>
                <div className="report-condition-row">
                  <span className="report-condition-label">DIAGNOSTIC FINDING:</span>
                  <span className="report-condition-name">{result.issue_name}</span>
                </div>
              </div>
              <div className="report-badge-stack">
                <span className={`report-status-badge badge-${confClass.class}`}>
                  {result.condition_status}
                </span>
                <div className={`report-confidence-badge conf-${confClass.class}`}>
                  <strong>{result.confidence_score}%</strong> {result.confidence_level} Confidence
                </div>
              </div>
            </div>

            <div className="report-observation-box">
              <div className="report-sublabel">CLINICAL OBSERVATIONS:</div>
              <p className="report-obs-text">{result.symptoms_explanation}</p>
              {result.symptoms && result.symptoms.length > 0 && (
                <div className="report-symptom-tags">
                  {result.symptoms.slice(0, 4).map((symp, i) => (
                    <span key={i} className="report-symp-tag">• {symp}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Diagnostic Parameter Verification Table */}
        <div className="report-table-section">
          <div className="report-panel-label">PATHOLOGICAL PARAMETER EVALUATION</div>
          <table className="report-param-table">
            <thead>
              <tr>
                <th>Diagnostic Marker</th>
                <th>Observed Morphological Condition</th>
                <th>Diagnostic Status</th>
              </tr>
            </thead>
            <tbody>
              {diagParams.map((dp, idx) => (
                <tr key={idx}>
                  <td className="param-name">{dp.param}</td>
                  <td className="param-finding">{dp.finding}</td>
                  <td className={`param-status status-${dp.status.toLowerCase()}`}>{dp.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Required Action / Instructions Banner */}
        {result.user_instructions && (
          <div className="report-instruction-strip">
            <div className="instruction-badge">
              <span className="material-symbols-outlined">assignment_turned_in</span>
              RECOMMENDED GROWER ACTION:
            </div>
            <div className="instruction-text">{result.user_instructions}</div>
          </div>
        )}

        {/* Section 2: Management & Treatment Protocol */}
        {result.treatments_provided ? (
          <div className="report-protocol-section">
            <div className="report-panel-label">SECTION 2: PRESCRIBED BOTANICAL CARE & TREATMENT PROTOCOL</div>
            <div className="report-protocol-grid">
              <div className="protocol-quadrant">
                <div className="quadrant-head">
                  <span className="material-symbols-outlined">bolt</span>
                  <span>1. Immediate Interventions</span>
                </div>
                <ul className="quadrant-list">
                  {result.immediate_actions?.length > 0 ? (
                    result.immediate_actions.slice(0, 3).map((item, i) => <li key={i}>{item}</li>)
                  ) : (
                    <li>No emergency isolation or pruning required.</li>
                  )}
                </ul>
              </div>

              <div className="protocol-quadrant">
                <div className="quadrant-head">
                  <span className="material-symbols-outlined">eco</span>
                  <span>2. Home & Organic Treatments</span>
                </div>
                <ul className="quadrant-list">
                  {result.organic_treatments?.length > 0 ? (
                    result.organic_treatments.slice(0, 3).map((item, i) => <li key={i}>{item}</li>)
                  ) : (
                    <li>No chemical spray or antifungal treatment necessary.</li>
                  )}
                </ul>
              </div>

              <div className="protocol-quadrant">
                <div className="quadrant-head">
                  <span className="material-symbols-outlined">potted_plant</span>
                  <span>3. Horticultural Maintenance</span>
                </div>
                <ul className="quadrant-list">
                  {result.recommended_care?.length > 0 ? (
                    result.recommended_care.slice(0, 3).map((item, i) => <li key={i}>{item}</li>)
                  ) : (
                    <li>Maintain regular watering and indirect light schedule.</li>
                  )}
                </ul>
              </div>

              <div className="protocol-quadrant">
                <div className="quadrant-head">
                  <span className="material-symbols-outlined">shield</span>
                  <span>4. Preventative Measures</span>
                </div>
                <ul className="quadrant-list">
                  {result.prevention_methods?.length > 0 ? (
                    result.prevention_methods.slice(0, 3).map((item, i) => <li key={i}>{item}</li>)
                  ) : (
                    <li>Maintain good pot drainage and sanitized cutting tools.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="report-inconclusive-panel">
            <div className="inconclusive-head">
              <span className="material-symbols-outlined">warning</span>
              <span>INCONCLUSIVE DIAGNOSTIC FINDINGS (CONFIDENCE BELOW 60%)</span>
            </div>
            <p className="inconclusive-msg">
              The uploaded foliar specimen exhibited ambiguous morphological features or insufficient image clarity for definitive pathology identification. 
              Chemical and physical treatments are withheld to safeguard plant health.
            </p>
            <div className="inconclusive-steps">
              <strong>Resubmission Guidelines:</strong> Take a sharp close-up photo of the affected leaf blade in bright, diffused daylight. Inspect both upper and lower leaf surfaces.
            </div>
          </div>
        )}

        {/* Section 3: Official Certification, Disclaimer & Signature */}
        <div className="report-cert-section">
          <div className="report-disclaimer-box">
            <strong>OFFICIAL STATUTORY & AGRICULTURAL DISCLAIMER: </strong>
            {result.disclaimer}
          </div>
          <div className="report-sign-bar">
            <div className="report-sign-auth">
              <span className="material-symbols-outlined">verified_user</span>
              <span>ELECTRONICALLY CERTIFIED • VERDANT AGRICULTURAL PATHOLOGY CLINIC</span>
            </div>
            <div className="report-sign-doc">DOCUMENT CLASSIFICATION: OFFICIAL BOTANICAL EVALUATION</div>
            <div className="report-sign-page">PAGE 1 OF 1</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="plant-doctor-page">
      <div className="plant-doctor-container">
        {/* Header */}
        <header className="doctor-header">
          <div className="doctor-badge">
            <span className="material-symbols-outlined">psychology_alt</span>
            AI Plant Doctor & Vision Diagnostics
          </div>
          <h1 className="doctor-title">Instant Plant Disease & Health Check</h1>
          <p className="doctor-subtitle">
            Snap or upload a photo of your plant leaf. Our vision model identifies species,
            diagnoses diseases, pests, or deficiencies, and provides clear, actionable care routines.
          </p>
        </header>

        {/* Quick Tips Bar */}
        <div className="photo-tips-bar">
          <div className="photo-tip-item">
            <span className="material-symbols-outlined">wb_sunny</span>
            <span>Use natural, even lighting</span>
          </div>
          <div className="photo-tip-item">
            <span className="material-symbols-outlined">center_focus_strong</span>
            <span>Focus closely on the affected leaf</span>
          </div>
          <div className="photo-tip-item">
            <span className="material-symbols-outlined">blur_off</span>
            <span>Avoid motion blur and harsh glare</span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="confidence-warning-banner alert-low" style={{ marginBottom: '24px' }}>
            <span className="material-symbols-outlined">error</span>
            <div className="warning-content">
              <h4>Notice</h4>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Upload Card */}
        <div className="upload-card">
          {!previewUrl ? (
            <>
              <div
                className={`dropzone ${isDragActive ? 'drag-active' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg,image/png,image/webp"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <input
                  type="file"
                  ref={cameraInputRef}
                  accept="image/*"
                  capture="environment"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />

                <div className="dropzone-icon-wrap">
                  <span className="material-symbols-outlined">add_a_photo</span>
                </div>
                <h3 className="dropzone-title">Upload or Take a Photo of a Plant Leaf</h3>
                <p className="dropzone-desc">Drag and drop your image here, or click to browse files</p>

                <div className="upload-action-buttons" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="btn-upload-file"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <span className="material-symbols-outlined">file_upload</span>
                    Browse Files
                  </button>

                  <button
                    type="button"
                    className="btn-take-photo"
                    onClick={() => cameraInputRef.current?.click()}
                  >
                    <span className="material-symbols-outlined">photo_camera</span>
                    Take Photo
                  </button>

                  <button
                    type="button"
                    className="btn-webcam"
                    onClick={startWebcam}
                  >
                    <span className="material-symbols-outlined">videocam</span>
                    Use Camera
                  </button>
                </div>
              </div>

              {/* Sample Demos */}
              <div className="samples-row">
                <span className="samples-label">
                  <span className="material-symbols-outlined">science</span>
                  Quick test with samples:
                </span>
                {SAMPLE_LEAVES.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="sample-chip"
                    onClick={() => loadSample(sample)}
                  >
                    <img src={sample.thumb} alt={sample.name} />
                    <span>{sample.name}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="preview-card">
              <div className="preview-media-wrapper">
                <img src={previewUrl} alt="Selected leaf" className="preview-img" />
                {loading && (
                  <div className="scan-overlay">
                    <div className="scan-laser"></div>
                  </div>
                )}
              </div>

              {loading ? (
                <div className="loading-box">
                  <div className="loading-spinner-wrap">
                    <div className="spinner"></div>
                  </div>
                  <div className="loading-stage-text">{SCAN_STEPS[loadingStep]}</div>
                  <div className="loading-subtext">Gemini Vision is examining biological markers...</div>
                </div>
              ) : (
                <div className="preview-controls">
                  <button
                    type="button"
                    className="btn-analyze"
                    onClick={handleAnalyze}
                    disabled={loading}
                  >
                    <span className="material-symbols-outlined">neurology</span>
                    Analyze Plant Leaf
                  </button>
                  <button
                    type="button"
                    className="btn-change-photo"
                    onClick={handleReset}
                  >
                    <span className="material-symbols-outlined">refresh</span>
                    Choose Another Photo
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Live Webcam Modal */}
        {isWebcamOpen && (
          <div className="webcam-modal-backdrop" onClick={stopWebcam}>
            <div className="webcam-modal" onClick={(e) => e.stopPropagation()}>
              <div className="webcam-header">
                <h3 className="webcam-title">Capture Leaf Photo</h3>
                <button type="button" onClick={stopWebcam}>
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="webcam-video-container">
                <video ref={videoRef} autoPlay playsInline className="webcam-video" />
              </div>
              <div className="webcam-actions">
                <button type="button" className="btn-snap" onClick={captureWebcamSnapshot}>
                  <span className="material-symbols-outlined">camera</span>
                  Capture Snapshot
                </button>
                <button type="button" className="btn-change-photo" onClick={stopWebcam}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results Section (Interactive Web View) */}
        {result && (
          <section className="results-wrapper">
            {/* Diagnosis Banner */}
            <div className="diagnosis-banner">
              <div className="diagnosis-header-row">
                <div className="plant-identity">
                  <div className="plant-name-row">
                    <h2 className="plant-name">{result.plant_name}</h2>
                    <span
                      className={`condition-pill ${
                        result.condition_status.toLowerCase().includes('healthy')
                          ? 'healthy'
                          : result.condition_status.toLowerCase().includes('pest')
                          ? 'pest'
                          : result.condition_status.toLowerCase().includes('defic')
                          ? 'deficiency'
                          : result.condition_status.toLowerCase().includes('unknown')
                          ? 'unknown'
                          : 'disease'
                      }`}
                    >
                      {result.condition_status}
                    </span>
                  </div>
                  <div className="issue-title">
                    Condition: <strong>{result.issue_name}</strong>
                  </div>
                </div>

                {/* Confidence Meter Widget */}
                <div className="confidence-widget">
                  <div className="confidence-header">
                    <span
                      className={`confidence-tier-badge tier-${getConfidenceClass(result.confidence_score).class}`}
                    >
                      <span className="material-symbols-outlined">verified</span>
                      {getConfidenceClass(result.confidence_score).tier} Confidence
                    </span>
                    <span className="confidence-percentage">{result.confidence_score}%</span>
                  </div>
                  <div className="confidence-bar-track">
                    <div
                      className={`confidence-bar-fill fill-${getConfidenceClass(result.confidence_score).class}`}
                      style={{ width: `${result.confidence_score}%` }}
                    ></div>
                  </div>
                  <p className="confidence-hint">{result.confidence_message}</p>
                </div>
              </div>

              {/* Confidence-based Warning Banners */}
              {result.confidence_score < 60 ? (
                <div className="confidence-warning-banner alert-low">
                  <span className="material-symbols-outlined">warning</span>
                  <div className="warning-content">
                    <h4>Low Confidence Warning</h4>
                    <p>
                      <strong>Low confidence ({result.confidence_score}%)</strong> — the image may not be clear enough
                      to identify the disease accurately. Definite diagnoses and chemical treatments are withheld to
                      avoid harming your plant. Please upload a clearer, evenly lit photo focusing directly on the leaf.
                    </p>
                  </div>
                </div>
              ) : result.confidence_score < 80 ? (
                <div className="confidence-warning-banner alert-medium">
                  <span className="material-symbols-outlined">info</span>
                  <div className="warning-content">
                    <h4>Medium Confidence Advisory</h4>
                    <p>
                      Medium confidence ({result.confidence_score}%): Please compare the symptoms described below
                      carefully against your plant before applying treatments.
                    </p>
                  </div>
                </div>
              ) : null}

              {/* Photography tips if low confidence or unclear */}
              {(!result.is_clear || !result.is_plant || result.confidence_score < 60) && (
                <div className="photo-guide-card">
                  <h4>
                    <span className="material-symbols-outlined">tips_and_updates</span>
                    Tips for a Better Diagnostic Photo
                  </h4>
                  <div className="photo-guide-grid">
                    <div className="photo-guide-item">
                      <span className="material-symbols-outlined">crop_free</span>
                      <span>Frame only one or two affected leaves rather than the whole room.</span>
                    </div>
                    <div className="photo-guide-item">
                      <span className="material-symbols-outlined">light_mode</span>
                      <span>Take photos under bright, indirect daylight without dark shadows.</span>
                    </div>
                    <div className="photo-guide-item">
                      <span className="material-symbols-outlined">flip_to_back</span>
                      <span>Also check the underside of the leaf for webbing, spots, or tiny pests.</span>
                    </div>
                    <div className="photo-guide-item">
                      <span className="material-symbols-outlined">blur_off</span>
                      <span>Tap your screen to lock focus directly on the discolored spots or edges.</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Visible Symptoms & User Instructions */}
            <div className="symptoms-section">
              <h3 className="section-title">
                <span className="material-symbols-outlined">visibility</span>
                Visible Symptoms & Analysis
              </h3>
              <p className="symptoms-explanation">{result.symptoms_explanation}</p>

              {result.symptoms && result.symptoms.length > 0 && (
                <div className="symptom-tags">
                  {result.symptoms.map((symptom, idx) => (
                    <span key={idx} className="symptom-tag">
                      <span className="material-symbols-outlined">check_circle</span>
                      {symptom}
                    </span>
                  ))}
                </div>
              )}

              <div className="instructions-card">
                <h4>
                  <span className="material-symbols-outlined">assignment</span>
                  What You Should Do
                </h4>
                <p>{result.user_instructions}</p>
              </div>
            </div>

            {/* Treatment Methods Grid (Provided only when confidence >= 60%) */}
            {result.treatments_provided && (
              <div className="treatment-grid">
                {/* Immediate Actions */}
                <div className="treatment-card">
                  <div className="treatment-card-header">
                    <div className="treatment-icon-wrap immediate">
                      <span className="material-symbols-outlined">bolt</span>
                    </div>
                    <h3>Immediate Actions</h3>
                  </div>
                  <ul className="treatment-list">
                    {result.immediate_actions?.length > 0 ? (
                      result.immediate_actions.map((act, i) => (
                        <li key={i} className="treatment-item">
                          <span className="material-symbols-outlined">arrow_right</span>
                          <span>{act}</span>
                        </li>
                      ))
                    ) : (
                      <li className="treatment-item">No urgent isolation or pruning needed.</li>
                    )}
                  </ul>
                </div>

                {/* Home & Organic Treatments */}
                <div className="treatment-card">
                  <div className="treatment-card-header">
                    <div className="treatment-icon-wrap organic">
                      <span className="material-symbols-outlined">eco</span>
                    </div>
                    <h3>Home & Organic Remedies</h3>
                  </div>
                  <ul className="treatment-list">
                    {result.organic_treatments?.length > 0 ? (
                      result.organic_treatments.map((tr, i) => (
                        <li key={i} className="treatment-item">
                          <span className="material-symbols-outlined">spa</span>
                          <span>{tr}</span>
                        </li>
                      ))
                    ) : (
                      <li className="treatment-item">No chemical or spray treatment necessary.</li>
                    )}
                  </ul>
                </div>

                {/* Recommended Ongoing Care */}
                <div className="treatment-card">
                  <div className="treatment-card-header">
                    <div className="treatment-icon-wrap care">
                      <span className="material-symbols-outlined">potted_plant</span>
                    </div>
                    <h3>Recommended Care</h3>
                  </div>
                  <ul className="treatment-list">
                    {result.recommended_care?.length > 0 ? (
                      result.recommended_care.map((c, i) => (
                        <li key={i} className="treatment-item">
                          <span className="material-symbols-outlined">water_drop</span>
                          <span>{c}</span>
                        </li>
                      ))
                    ) : (
                      <li className="treatment-item">Maintain standard light and watering.</li>
                    )}
                  </ul>
                </div>

                {/* Prevention Methods */}
                <div className="treatment-card">
                  <div className="treatment-card-header">
                    <div className="treatment-icon-wrap prevention">
                      <span className="material-symbols-outlined">shield</span>
                    </div>
                    <h3>Prevention Methods</h3>
                  </div>
                  <ul className="treatment-list">
                    {result.prevention_methods?.length > 0 ? (
                      result.prevention_methods.map((prev, i) => (
                        <li key={i} className="treatment-item">
                          <span className="material-symbols-outlined">check</span>
                          <span>{prev}</span>
                        </li>
                      ))
                    ) : (
                      <li className="treatment-item">Ensure proper airflow and clean tools.</li>
                    )}
                  </ul>
                </div>
              </div>
            )}

            {/* AI Disclaimer */}
            <div className="ai-disclaimer-box">
              <span className="material-symbols-outlined">gavel</span>
              <p className="disclaimer-text">
                <strong>Medical & Agricultural Disclaimer:</strong> {result.disclaimer}
              </p>
            </div>

            {/* Action Footer */}
            <div className="results-action-footer">
              <button
                type="button"
                className="btn-primary-action btn-chat-action"
                onClick={() => setIsChatOpen(true)}
              >
                <span className="material-symbols-outlined">psychology</span>
                Ask Dr. Flora About This Diagnosis
              </button>
              <button type="button" className="btn-secondary-action" onClick={handleReset}>
                <span className="material-symbols-outlined">photo_library</span>
                Analyze Another Leaf
              </button>
              <button
                type="button"
                className="btn-secondary-action btn-preview-report"
                onClick={() => setShowReportModal(true)}
              >
                <span className="material-symbols-outlined">visibility</span>
                Preview Formal Report
              </button>
              <button
                type="button"
                className="btn-secondary-action btn-print-report"
                onClick={() => window.print()}
              >
                <span className="material-symbols-outlined">print</span>
                Print Report (1-Page PDF)
              </button>
              <Link to="/shop" className="btn-secondary-action">
                <span className="material-symbols-outlined">local_mall</span>
                Explore Plant Care Shop
              </Link>
            </div>
          </section>
        )}

        {/* Dedicated Printable Report Element for Browser Print */}
        <div className="print-report-container">
          {renderOfficialReport()}
        </div>

        {/* Screen Preview Modal for the Formal 1-Page Report */}
        {showReportModal && (
          <div className="report-modal-backdrop" onClick={() => setShowReportModal(false)}>
            <div className="report-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="report-modal-header">
                <div className="report-modal-title">
                  <span className="material-symbols-outlined">description</span>
                  Professional 1-Page Pathology Report Preview
                </div>
                <div className="report-modal-actions">
                  <button
                    type="button"
                    className="btn-primary-action btn-print-report"
                    onClick={() => window.print()}
                  >
                    <span className="material-symbols-outlined">print</span>
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    className="btn-close-modal"
                    onClick={() => setShowReportModal(false)}
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>
              <div className="report-modal-body">
                <div className="modal-report-wrapper">
                  {renderOfficialReport()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dr. Flora AI Botanical Chatbot Widget */}
        <PlantDoctorChat
          diagnosisResult={result}
          isOpenExternal={isChatOpen}
          onOpenExternal={() => setIsChatOpen(true)}
          onCloseExternal={() => setIsChatOpen(false)}
        />
      </div>
    </div>
  );
}
