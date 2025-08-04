import React, { useState, useRef } from 'react';
import api from '../utils/axiosConfig';

const FileUpload = ({ 
  type = 'profile', 
  onUploadSuccess, 
  onUploadError, 
  accept = 'image/*',
  maxSize = 2048, // 2MB por defecto
  className = '',
  style = {}
}) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const getUploadEndpoint = () => {
    switch (type) {
      case 'profile':
        return '/upload/profile-image';
      case 'course':
        return '/upload/course-image';
      case 'task':
        return '/upload/task-image';
      case 'multimedia':
        return '/upload/multimedia';
      default:
        return '/upload/profile-image';
    }
  };

  const getAcceptTypes = () => {
    switch (type) {
      case 'multimedia':
        return '.mp4,.avi,.mov,.pdf,.doc,.docx,.ppt,.pptx,.txt';
      default:
        return 'image/*';
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    // Validar tamaño del archivo
    if (file.size > maxSize * 1024) {
      onUploadError?.(`El archivo es demasiado grande. Máximo ${maxSize}KB`);
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      const fieldName = type === 'multimedia' ? 'file' : 'image';
      formData.append(fieldName, file);

      const response = await api.post(getUploadEndpoint(), formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percentCompleted);
        },
      });

      console.log("Respuesta del servidor:", response.data);
      if (response.data.success) {
        onUploadSuccess?.(response.data.data);
      } else {
        onUploadError?.(response.data.message || 'Error al subir el archivo');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      console.error('Error response:', error.response?.data);
      onUploadError?.(
        error.response?.data?.message || 
        'Error al subir el archivo. Intenta de nuevo.'
      );
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const getUploadText = () => {
    switch (type) {
      case 'profile':
        return 'Subir foto de perfil';
      case 'course':
        return 'Subir imagen del curso';
      case 'task':
        return 'Subir imagen de tarea';
      case 'multimedia':
        return 'Subir archivo multimedia';
      default:
        return 'Subir archivo';
    }
  };

  return (
    <div
      className={`file-upload ${className}`}
      style={{
        width: '100%',
        ...style
      }}
    >
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={openFileDialog}
        style={{
          border: `2px dashed ${dragActive ? '#3B82F6' : '#E5E7EB'}`,
          borderRadius: '8px',
          padding: '20px',
          textAlign: 'center',
          cursor: uploading ? 'not-allowed' : 'pointer',
          backgroundColor: dragActive ? '#F0F9FF' : '#F9FAFB',
          transition: 'all 0.2s ease',
          opacity: uploading ? 0.7 : 1,
        }}
      >
        {uploading ? (
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏳</div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
              Subiendo archivo...
            </div>
            <div style={{ 
              width: '100%', 
              height: '4px', 
              backgroundColor: '#E5E7EB',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: '#3B82F6',
                transition: 'width 0.3s ease'
              }} />
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '5px' }}>
              {progress}% completado
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
              {type === 'multimedia' ? '📁' : '📷'}
            </div>
            <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
              {getUploadText()}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6B7280' }}>
              Arrastra y suelta aquí, o haz clic para seleccionar
            </div>
            <div style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '5px' }}>
              Máximo {maxSize}KB
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={getAcceptTypes()}
        onChange={handleFileInput}
        style={{ display: 'none' }}
        disabled={uploading}
      />
    </div>
  );
};

export default FileUpload; 