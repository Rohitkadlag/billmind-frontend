import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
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
      <div className="max-w-[640px] mx-auto">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
          <div className="space-y-6">
            <div className="text-6xl mb-4">{PROCESSING_STEPS[currentStep].icon}</div>
            
            <div className="space-y-2">
              <p className="text-lg font-medium text-slate-800">{PROCESSING_STEPS[currentStep].text}</p>
              {currentStep < PROCESSING_STEPS.length - 1 && (
                <Loader2 className="w-6 h-6 animate-spin text-blue-600 mx-auto" />
              )}
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-sm text-slate-500">
              Step {currentStep + 1} of {PROCESSING_STEPS.length}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[640px] mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Processing Failed</h3>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <div className="max-w-[640px] mx-auto">
        <BillResultCard result={result} onReset={handleReset} />
      </div>
    );
  }

  return (
    <div className="max-w-[640px] mx-auto">
      <UploadZone onFileSelect={handleFileSelect} />
    </div>
  );
}
