import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, X, Zap } from 'lucide-react';

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export default function UploadZone({ onFileSelect }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError(null);

    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.errors[0]?.code === 'file-too-large') {
        setError('File must be under 10MB');
      } else if (rejection.errors[0]?.code === 'file-invalid-type') {
        setError('Please upload an image or PDF');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);

      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'application/pdf': ['.pdf'],
    },
    maxSize: MAX_SIZE,
    maxFiles: 1,
    disabled: !!selectedFile,
  });

  const handleRemove = () => {
    setSelectedFile(null);
    setPreview(null);
    setError(null);
  };

  const handleProcess = () => {
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  if (selectedFile) {
    return (
      <div className="space-y-4">
        <div className="border-2 border-slate-200/60 rounded-2xl p-8 text-center bg-white/80 backdrop-blur-sm">
          {preview ? (
            <img 
              src={preview} 
              alt="Preview" 
              className="max-h-48 mx-auto rounded-xl object-contain shadow-sm"
            />
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-3">
                <FileText className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-sm font-semibold text-slate-700">{selectedFile.name}</p>
            </div>
          )}

          <div className="mt-4 space-y-1">
            <p className="text-sm font-semibold text-slate-700">{selectedFile.name}</p>
            <p className="text-xs text-slate-400 font-medium">{formatFileSize(selectedFile.size)}</p>
          </div>

          <button
            onClick={handleRemove}
            className="mt-3 text-xs font-semibold text-red-500 hover:text-red-600 transition-colors"
          >
            Remove file
          </button>
        </div>

        <button
          onClick={handleProcess}
          className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 font-semibold shadow-lg shadow-blue-500/20"
        >
          <Zap className="w-4 h-4" />
          Process Bill with AI
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-14 text-center cursor-pointer transition-all duration-200 ${
          isDragActive
            ? 'border-blue-400 bg-blue-50/50 scale-[1.01]'
            : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 bg-white/60 backdrop-blur-sm'
        }`}
      >
        <input {...getInputProps()} />
        
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <UploadCloud className="w-8 h-8 text-blue-500" />
        </div>

        <p className="text-lg font-bold text-slate-800 mb-1">
          {isDragActive ? 'Drop your bill here' : 'Drop your bill here'}
        </p>
        <p className="text-sm text-slate-400 font-medium mb-5">or click to browse files</p>
        <div className="flex items-center justify-center gap-2">
          <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-wider">JPG</span>
          <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-wider">PNG</span>
          <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-wider">PDF</span>
          <span className="text-[10px] text-slate-400 font-medium ml-1">up to 10MB</span>
        </div>
      </div>

      {error && (
        <div className="mt-3 px-4 py-2.5 bg-red-50 border border-red-100 rounded-xl">
          <p className="text-sm text-red-600 text-center font-medium">{error}</p>
        </div>
      )}
    </div>
  );
}
