import api from '../utils/axiosConfig';

class FileService {
  /**
   * Subir imagen de perfil
   */
  static async uploadProfileImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/upload/profile-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }

  /**
   * Subir imagen de curso
   */
  static async uploadCourseImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/upload/course-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }

  /**
   * Subir archivo multimedia
   */
  static async uploadMultimedia(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/upload/multimedia', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }

  /**
   * Subir imagen de tarea
   */
  static async uploadTaskImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await api.post('/upload/task-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }

  /**
   * Obtener archivos por tipo
   */
  static async getFilesByType(type = 'all') {
    const response = await api.get(`/files/${type}`);
    return response.data;
  }

  /**
   * Eliminar archivo
   */
  static async deleteFile(path) {
    const response = await api.delete('/files/delete', {
      data: { path }
    });
    return response.data;
  }

  /**
   * Validar archivo antes de subir
   */
  static validateFile(file, options = {}) {
    const {
      maxSize = 2048, // 2MB por defecto
      allowedTypes = ['image/*'],
      customValidation = null
    } = options;

    // Validar tamaño
    if (file.size > maxSize * 1024) {
      return {
        valid: false,
        error: `El archivo es demasiado grande. Máximo ${maxSize}KB`
      };
    }

    // Validar tipo de archivo
    const isValidType = allowedTypes.some(type => {
      if (type.endsWith('/*')) {
        const baseType = type.replace('/*', '');
        return file.type.startsWith(baseType);
      }
      return file.type === type;
    });

    if (!isValidType) {
      return {
        valid: false,
        error: `Tipo de archivo no permitido. Tipos permitidos: ${allowedTypes.join(', ')}`
      };
    }

    // Validación personalizada
    if (customValidation) {
      const customResult = customValidation(file);
      if (!customResult.valid) {
        return customResult;
      }
    }

    return { valid: true };
  }

  /**
   * Generar URL de vista previa para imágenes
   */
  static getPreviewUrl(file) {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file);
    }
    return null;
  }

  /**
   * Formatear tamaño de archivo
   */
  static formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  /**
   * Obtener icono según tipo de archivo
   */
  static getFileIcon(fileType) {
    if (fileType.startsWith('image/')) return '🖼️';
    if (fileType.startsWith('video/')) return '🎥';
    if (fileType.startsWith('audio/')) return '🎵';
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('word') || fileType.includes('document')) return '📝';
    if (fileType.includes('powerpoint') || fileType.includes('presentation')) return '📊';
    if (fileType.includes('excel') || fileType.includes('spreadsheet')) return '📈';
    if (fileType.includes('text')) return '📄';
    return '📁';
  }
}

export default FileService; 