import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, X } from 'lucide-react';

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
        <div className="border-2 border-slate-200 rounded-2xl p-8 text-center bg-white">
          {preview ? (
            <img 
              src={preview} 
              alt="Preview" 
              className="max-h-48 mx-auto rounded-lg object-contain"
            />
          ) : (
            <div className="flex flex-col items-center">
              <FileText className="w-16 h-16 text-slate-400 mb-2" />
              <p className="text-sm font-medium text-slate-700">{selectedFile.name}</p>
            </div>
          )}

          <div className="mt-4 space-y-2">
            <p className="text-sm text-slate-600">{selectedFile.name}</p>
            <p className="text-xs text-slate-400">{formatFileSize(selectedFile.size)}</p>
          </div>

          <button
            onClick={handleRemove}
            className="mt-3 text-sm text-slate-600 hover:text-slate-900 underline"
          >
            Change file
          </button>
        </div>

        <button
          onClick={handleProcess}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Process Bill
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-blue-400 bg-blue-50/50'
            : 'border-slate-300 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
      >
        <input {...getInputProps()} />
        
        <UploadCloud className="w-16 h-16 text-slate-400 mx-auto mb-4" />

        <p className="text-lg font-medium text-slate-700 mb-1">
          {isDragActive ? 'Drop your bill here' : 'Drop your bill here'}
        </p>
        <p className="text-sm text-slate-400 mb-4">or click to browse</p>
        <p className="text-xs text-slate-400">Supports JPG, PNG, PDF up to 10MB</p>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
}
