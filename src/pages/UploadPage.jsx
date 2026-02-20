import { useState, useEffect } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { processBill } from '@/api/billsApi';
import UploadZone from '@/components/upload/UploadZone';
import BillResultCard from '@/components/upload/BillResultCard';

const PROCESSING_STEPS = [
  { icon: '🔍', text: 'Reading with OCR...' },
  { icon: '🤖', text: 'Parsing with AI...' },
  { icon: '🔎', text: 'Checking anomalies...' },
  { icon: '💾', text: 'Saving...' },
  { icon: '✅', text: 'Done!' },
];

export default function UploadPage() {
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (processing && currentStep < PROCESSING_STEPS.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [processing, currentStep]);

  const handleFileSelect = async (file) => {
    setProcessing(true);
    setCurrentStep(0);
    setError(null);
    setResult(null);

    try {
      const response = await processBill(file);
      
      if (response.success) {
        setCurrentStep(PROCESSING_STEPS.length - 1);
        setTimeout(() => {
          setResult(response);
          setProcessing(false);
        }, 1000);
      } else {
        setError(response.error || 'Failed to process bill');
        setProcessing(false);
      }
    } catch (err) {
      setError(err.message || 'An error occurred while processing the bill');
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setCurrentStep(0);
  };

  if (processing) {
    const progress = ((currentStep + 1) / PROCESSING_STEPS.length) * 100;

    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Upload</h2>
          <p className="text-sm text-slate-400 mt-1">Processing your bill...</p>
        </div>
        <div className="max-w-[640px] mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-10 border border-slate-200/60 text-center shadow-sm">
            <div className="space-y-6">
              <div className="text-6xl mb-4">{PROCESSING_STEPS[currentStep].icon}</div>
              
              <div className="space-y-3">
                <p className="text-lg font-bold text-slate-800">{PROCESSING_STEPS[currentStep].text}</p>
                {currentStep < PROCESSING_STEPS.length - 1 && (
                  <Loader2 className="w-6 h-6 animate-spin text-blue-500 mx-auto" />
                )}
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-xs text-slate-400 font-medium">
                Step {currentStep + 1} of {PROCESSING_STEPS.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Upload</h2>
          <p className="text-sm text-slate-400 mt-1">Upload a bill to process with AI</p>
        </div>
        <div className="max-w-[640px] mx-auto">
          <div className="bg-red-50/80 backdrop-blur-sm border border-red-200/60 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-red-900 mb-2">Processing Failed</h3>
            <p className="text-red-600 text-sm mb-4">{error}</p>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all duration-200 font-semibold text-sm shadow-sm shadow-red-500/20"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Upload</h2>
          <p className="text-sm text-slate-400 mt-1">Bill processed successfully</p>
        </div>
        <div className="max-w-[640px] mx-auto">
          <BillResultCard result={result} onReset={handleReset} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Upload</h2>
        <p className="text-sm text-slate-400 mt-1">Upload a bill to process with AI</p>
      </div>
      <div className="max-w-[640px] mx-auto">
        <UploadZone onFileSelect={handleFileSelect} />
      </div>
    </div>
  );
}
