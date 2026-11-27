import React, { useState, useRef } from 'react';
import { 
  ScanLine, 
  Upload, 
  Camera, 
  Trash2, 
  RefreshCw, 
  AlertCircle, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Info, 
  HeartHandshake, 
  Sparkles,
  ArrowRight,
  History,
  HelpCircle,
  Eye,
  Check
} from 'lucide-react';
import { apiService } from '../services/api';
import { useGarden } from '../context/GardenContext';
import { useToast } from '../context/ToastContext';
import { PlantScanAnalysis, PlantScan } from '../types';
import { HealthBadge } from '../components/common/HealthBadge';

export const PlantScanner: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<PlantScanAnalysis | null>(null);
  const [selectedHistoryScan, setSelectedHistoryScan] = useState<PlantScan | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'scanner' | 'history'>('scanner');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { saveScan, scans, plants } = useGarden();
  const { success, error, warning } = useToast();

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      error('Invalid File Type', 'Please upload a plant photo (JPG, PNG, or WEBP).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      error('File Too Large', 'Maximum image size is 15MB.');
      return;
    }

    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
      setScanResult(null);
    };
    reader.readAsDataURL(file);
  };

  // Device Camera Capture
  const startCamera = async () => {
    setIsCameraActive(true);
    setScanResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      setIsCameraActive(false);
      warning('Camera Unavailable', 'Could not open camera stream. Please use file upload.');
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setSelectedImage(dataUrl);
      setMimeType('image/jpeg');
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setScanResult(null);
    stopCamera();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Run AI analysis
  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsScanning(true);
    try {
      const res = await apiService.scanPlant(selectedImage, mimeType);
      if (res.success && res.data) {
        setScanResult(res.data);
        
        // Save scan in database
        saveScan({
          image_url: selectedImage,
          health_score: res.data.healthScore,
          health_status: res.data.healthStatus,
          analysis: res.data,
        });

        success('Analysis Complete! 🌱', `Identified: ${res.data.plantName} (${res.data.healthScore}% Health).`);
      }
    } catch (err: any) {
      error('Scan Failed', err.message || 'Could not complete plant analysis.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-forest text-white shadow-lg">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/20 text-leaf-light text-xs font-bold uppercase tracking-wider">
            <ScanLine className="w-3.5 h-3.5" />
            <span>Signature AI Feature</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">AI Plant Scanner & Diagnostic Clinic</h1>
          <p className="text-xs sm:text-sm text-sage/80">
            Powered by Google Gemini Vision. Identify plant species and diagnose diseases, pests, and deficiencies.
          </p>
        </div>

        {/* View Switch */}
        <div className="flex rounded-xl bg-forest-dark/40 p-1 border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'scanner' ? 'bg-leaf text-white shadow' : 'text-sage/70 hover:text-white'
            }`}
          >
            <ScanLine className="w-3.5 h-3.5" />
            <span>Scanner</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'history' ? 'bg-leaf text-white shadow' : 'text-sage/70 hover:text-white'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Scan History ({scans.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'scanner' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image Upload & Preview Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
              <h2 className="font-serif text-lg font-bold text-forest">Plant Photograph</h2>
              <p className="text-xs text-bark-muted leading-relaxed">
                Upload a clear close-up of the plant leaf, flower, or symptom area for optimal diagnosis.
              </p>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Hidden canvas for snapshot capture */}
              <canvas ref={canvasRef} className="hidden" />

              {/* Camera Active View */}
              {isCameraActive ? (
                <div className="rounded-2xl overflow-hidden border-2 border-leaf bg-black aspect-square relative flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                    <button
                      onClick={capturePhoto}
                      className="bg-leaf hover:bg-leaf-light text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Take Photo</span>
                    </button>
                    <button
                      onClick={stopCamera}
                      className="bg-bark/80 hover:bg-bark text-white px-4 py-2 rounded-xl text-xs font-semibold backdrop-blur-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : selectedImage ? (
                /* Uploaded Image Preview */
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden border-2 border-sage aspect-square group shadow-inner">
                    <img
                      src={selectedImage}
                      alt="Uploaded plant specimen"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-bark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2.5 rounded-xl bg-white text-forest hover:bg-sage transition-colors text-xs font-semibold flex items-center gap-1.5 shadow-md"
                        title="Replace Image"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Replace</span>
                      </button>
                      <button
                        onClick={handleClearImage}
                        className="p-2.5 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-colors text-xs font-semibold flex items-center gap-1.5 shadow-md"
                        title="Remove Image"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 py-2.5 px-3 rounded-xl border border-sage/80 hover:bg-sage/40 text-xs font-semibold text-bark transition-colors text-center"
                    >
                      Change Photo
                    </button>
                    <button
                      onClick={handleClearImage}
                      className="py-2.5 px-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              ) : (
                /* Empty Upload Dropzone */
                <div className="space-y-4">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-sage-dark/50 hover:border-leaf rounded-2xl p-8 text-center cursor-pointer bg-cream/40 hover:bg-sage/20 transition-all flex flex-col items-center justify-center gap-3 aspect-square"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-leaf/15 text-leaf-dark flex items-center justify-center">
                      <Upload className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-forest">Click to upload plant photo</p>
                      <p className="text-xs text-bark-muted mt-1">Supports JPG, PNG, WEBP (Up to 15MB)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 py-2.5 rounded-xl bg-white border border-sage/80 hover:bg-sage/30 text-xs font-bold text-forest transition-colors flex items-center justify-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Browse Files</span>
                    </button>
                    <button
                      type="button"
                      onClick={startCamera}
                      className="flex-1 py-2.5 rounded-xl bg-white border border-sage/80 hover:bg-sage/30 text-xs font-bold text-forest transition-colors flex items-center justify-center gap-2"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Use Camera</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Action Button */}
              <button
                type="button"
                disabled={!selectedImage || isScanning}
                onClick={handleAnalyze}
                className="w-full bg-forest hover:bg-forest-light text-white py-3.5 rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-leaf-light" />
                    <span>Analyzing with Gemini Vision...</span>
                  </>
                ) : (
                  <>
                    <ScanLine className="w-4 h-4 text-leaf-light" />
                    <span>Analyse Plant Specimen</span>
                  </>
                )}
              </button>
            </div>

            {/* Scanning Guidance */}
            <div className="p-4 rounded-2xl bg-sage/40 border border-sage/60 text-xs text-bark space-y-2">
              <div className="flex items-center gap-2 font-bold text-forest">
                <Info className="w-4 h-4 text-leaf" />
                <span>Tips for accurate AI diagnosis:</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-bark-muted text-[11px]">
                <li>Capture under natural morning daylight (avoid harsh shadows).</li>
                <li>Focus closely on symptomatic areas (spots, curled tips, or pests).</li>
                <li>Include both affected foliage and a healthy leaf if possible.</li>
              </ul>
            </div>
          </div>

          {/* Right Column: AI Analysis Report */}
          <div className="lg:col-span-7">
            {scanResult ? (
              <div className="bg-white rounded-3xl border border-sage/80 shadow-md p-6 sm:p-8 space-y-6 animate-in fade-in duration-300">
                {/* Identification Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-sage/40 gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-leaf">Plant Identification</span>
                    <h2 className="font-serif text-2xl font-bold text-forest mt-0.5">{scanResult.plantName}</h2>
                    {scanResult.scientificName && (
                      <p className="text-xs font-serif italic text-bark-muted mt-0.5">{scanResult.scientificName}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <HealthBadge status={scanResult.healthStatus} score={scanResult.healthScore} />
                  </div>
                </div>

                {/* Score bar */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span className="text-forest">Estimated Plant Health Score</span>
                    <span className="text-leaf-dark">{scanResult.healthScore} / 100</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-sage overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        scanResult.healthScore >= 80 
                          ? 'bg-leaf' 
                          : scanResult.healthScore >= 50 
                          ? 'bg-amber-500' 
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${scanResult.healthScore}%` }}
                    />
                  </div>
                </div>

                {/* Detected Issues Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60">
                    <span className="text-[10px] font-bold uppercase text-bark-muted block mb-1">Possible Disease</span>
                    <p className="text-xs font-bold text-forest">
                      {scanResult.possibleDisease || 'None Detected'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60">
                    <span className="text-[10px] font-bold uppercase text-bark-muted block mb-1">Pest Activity</span>
                    <p className="text-xs font-bold text-forest">
                      {scanResult.possiblePest || 'No visible pests'}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F3] border border-sage/60">
                    <span className="text-[10px] font-bold uppercase text-bark-muted block mb-1">Nutrient Deficiency</span>
                    <p className="text-xs font-bold text-forest">
                      {scanResult.possibleDeficiency || 'Balanced nutrition'}
                    </p>
                  </div>
                </div>

                {/* Visible Symptoms vs Possible Causes (Prompt Section 8 requirement) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                    <h3 className="text-xs font-bold uppercase text-amber-900 tracking-wider mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      <span>Visible Symptoms Observed</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-amber-950">
                      {scanResult.visibleSymptoms?.map((sym, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-amber-600 font-bold">•</span>
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80">
                    <h3 className="text-xs font-bold uppercase text-blue-900 tracking-wider mb-2 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      <span>Probable Root Causes</span>
                    </h3>
                    <ul className="space-y-1.5 text-xs text-blue-950">
                      {scanResult.possibleCauses?.map((cause, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>{cause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recommended Treatments */}
                <div className="space-y-3">
                  <h3 className="font-serif text-base font-bold text-forest flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-leaf" />
                    <span>Recommended Treatment Steps (Organic)</span>
                  </h3>
                  <div className="space-y-2">
                    {scanResult.recommendedTreatment?.map((treat, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-sage/30 border border-sage/60 flex items-start gap-3 text-xs">
                        <span className="w-5 h-5 rounded-full bg-forest text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-bark leading-relaxed">{treat}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preventive Measures & Follow-Up */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-cream border border-sage/60">
                    <h4 className="text-xs font-bold uppercase text-forest tracking-wider mb-2">Long-Term Prevention</h4>
                    <ul className="space-y-1.5 text-xs text-bark-muted">
                      {scanResult.preventiveMeasures?.map((prev, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-leaf shrink-0 mt-0.5" />
                          <span>{prev}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-cream border border-sage/60">
                    <h4 className="text-xs font-bold uppercase text-forest tracking-wider mb-2">Next 7-14 Days Care</h4>
                    <ul className="space-y-1.5 text-xs text-bark-muted">
                      {scanResult.followUpCare?.map((fup, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-leaf font-bold">→</span>
                          <span>{fup}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Uncertainty & Medical Botanical Disclaimer (Prompt Section 8 requirement) */}
                <div className="p-4 rounded-2xl bg-sage/30 border border-sage/60 text-[11px] text-bark-muted flex items-start gap-3">
                  <ShieldAlert className="w-4 h-4 text-leaf-dark shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-forest font-semibold block mb-0.5">Diagnostic Transparency Notice:</strong>
                    <span>
                      {scanResult.uncertaintyNotes || 
                        "Visual photo analysis provides probable botanical diagnosis based on color patterns and morphology. It does not replace laboratory tissue culture tests. For stubborn infestations, consult your local agricultural extension."}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* Awaiting Scan Placeholder */
              <div className="bg-white rounded-3xl border border-sage/80 shadow-sm p-12 text-center h-full flex flex-col items-center justify-center space-y-4 min-h-[400px]">
                <div className="w-16 h-16 rounded-3xl bg-sage/60 text-forest flex items-center justify-center">
                  <ScanLine className="w-8 h-8 text-leaf" />
                </div>
                <div className="max-w-sm">
                  <h3 className="font-serif text-lg font-bold text-forest">Ready for Diagnosis</h3>
                  <p className="text-xs text-bark-muted mt-1 leading-relaxed">
                    Upload or snap a plant photograph on the left and click "Analyse Plant Specimen" to receive a full diagnostic report.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* History Tab */
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-forest mb-4">Previous Plant Scans & Reports</h2>
            
            {scans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scans.map((scan) => (
                  <div
                    key={scan.id}
                    onClick={() => {
                      setSelectedImage(scan.image_url);
                      setScanResult(scan.analysis);
                      setActiveTab('scanner');
                    }}
                    className="group rounded-2xl border border-sage/80 bg-[#FAF9F3] hover:border-leaf/50 transition-all cursor-pointer overflow-hidden shadow-sm hover:shadow-md"
                  >
                    <div className="aspect-video relative overflow-hidden bg-sage">
                      <img
                        src={scan.image_url}
                        alt={scan.analysis?.plantName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3">
                        <HealthBadge status={scan.health_status} score={scan.health_score} />
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <p className="font-serif text-base font-bold text-forest truncate">{scan.analysis?.plantName}</p>
                      <p className="text-xs text-bark-muted line-clamp-1">
                        {scan.analysis?.possibleDisease || 'Healthy Specimen'}
                      </p>
                      <div className="pt-2 border-t border-sage/40 flex items-center justify-between text-[11px] text-bark-muted">
                        <span>{new Date(scan.created_at).toLocaleDateString()}</span>
                        <span className="text-leaf font-bold group-hover:underline flex items-center gap-1">
                          <span>View Full Report</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-bark-muted space-y-2">
                <History className="w-10 h-10 text-leaf mx-auto opacity-50" />
                <p className="text-sm font-semibold text-forest">No scans saved yet</p>
                <p className="text-xs">Take your first photo in the scanner tab above.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
