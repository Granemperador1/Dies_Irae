import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  COLORS,
  FONTS,
  SHADOWS,
  BORDER_RADIUS,
} from "../theme/branding/branding";
import api from "../utils/axiosConfig";
import FileUpload from "../components/FileUpload";

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [professors, setProfessors] = useState([]);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [allCourses, setAllCourses] = useState([]);
  const [loadingAllCourses, setLoadingAllCourses] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
    fetchProfessors();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && { estado: statusFilter }),
      });

      const response = await api.get(`/cursos?${params}`);
      // CORRECCIÓN: Tomar el array de cursos desde response.data.data.data
      const paginated = response.data.data;
      if (!paginated || !Array.isArray(paginated.data)) {
        setCourses([]);
        setTotalPages(1);
        return;
      }
      setCourses(paginated.data);
      setTotalPages(paginated.last_page);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setCourses([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfessors = async () => {
    try {
      const response = await api.get("/usuarios?role=profesor");
      setProfessors(response.data.data);
    } catch (error) {
      console.error("Error fetching professors:", error);
    }
  };

  const fetchAllCourses = async () => {
    try {
      setLoadingAllCourses(true);
      // Obtener todos los cursos haciendo múltiples requests si es necesario
      let allCursos = [];
      let page = 1;
      let hasMorePages = true;
      
      while (hasMorePages) {
        const response = await api.get(`/cursos?page=${page}&per_page=50`);
        const paginated = response.data.data;
        
        if (paginated && Array.isArray(paginated.data)) {
          allCursos = [...allCursos, ...paginated.data];
          
          if (page >= paginated.last_page) {
            hasMorePages = false;
          } else {
            page++;
          }
        } else {
          hasMorePages = false;
        }
      }
      
      setAllCourses(allCursos);
      console.log("Total de cursos obtenidos:", allCursos.length);
    } catch (error) {
      console.error("Error fetching all courses:", error);
      // Fallback: usar los cursos actuales
      setAllCourses(courses);
    } finally {
      setLoadingAllCourses(false);
    }
  };

  const handleCreateCourse = async (courseData) => {
    try {
      await api.post("/cursos", courseData);
      setShowModal(false);
      fetchCourses();
    } catch (error) {
      console.error("Error creating course:", error);
    }
  };

  const handleUpdateCourse = async (id, courseData) => {
    try {
      await api.put(`/cursos/${id}`, courseData);
      setShowModal(false);
      setEditingCourse(null);
      fetchCourses();
    } catch (error) {
      console.error("Error updating course:", error);
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este curso?")) {
      try {
        await api.delete(`/cursos/${id}`);
        fetchCourses();
      } catch (error) {
        console.error("Error deleting course:", error);
      }
    }
  };

  const CourseModal = ({ course = null, onSave, onClose }) => {
    const [formData, setFormData] = useState({
      titulo: course?.titulo || "",
      descripcion: course?.descripcion || "",
      duracion: course?.duracion || "",
      nivel: course?.nivel || "principiante",
      precio: course?.precio || "",
      estado: course?.estado || "activo",
      instructor_id: course?.instructor_id || "",
      imagen_url: course?.imagen_url || "",
    });
    const [imagenSubida, setImagenSubida] = useState(course?.imagen_url || null);
    const [uploadSuccess, setUploadSuccess] = useState("");
    const [uploadError, setUploadError] = useState("");

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(course?.id, formData);
      // Limpiar estados de imagen después de guardar
      setImagenSubida(null);
      setUploadSuccess("");
      setUploadError("");
    };

    const handleImageUpload = (data) => {
      console.log("Imagen subida exitosamente:", data);
      console.log("URL de la imagen:", data.url);
      console.log("Tipo de data:", typeof data);
      console.log("Estructura completa de data:", JSON.stringify(data, null, 2));
      
      const imageUrl = data.url || data.imagen_url || data.path;
      console.log("URL final a usar:", imageUrl);
      
      setImagenSubida(imageUrl);
      setFormData({ ...formData, imagen_url: imageUrl });
      setUploadSuccess("Imagen subida exitosamente");
      setUploadError("");
      
      // Limpiar mensaje después de 3 segundos
      setTimeout(() => setUploadSuccess(""), 3000);
    };

    const handleUploadError = (error) => {
      console.error("Error al subir imagen:", error);
      setUploadError(error);
      setUploadSuccess("");
      
      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setUploadError(""), 5000);
    };

    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 0, 0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          backdropFilter: "blur(5px)",
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.surface} 0%, ${COLORS.surface}dd 100%)`,
            borderRadius: BORDER_RADIUS.xl,
            padding: "0",
            width: "95%",
            maxWidth: "800px",
            maxHeight: "95vh",
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            border: `1px solid ${COLORS.border}`,
            position: "relative",
          }}
        >
          {/* Header con gradiente */}
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
              padding: "25px 30px",
              borderTopLeftRadius: BORDER_RADIUS.xl,
              borderTopRightRadius: BORDER_RADIUS.xl,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-50%",
                right: "-50%",
                width: "200%",
                height: "200%",
                background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
                animation: "pulse 3s ease-in-out infinite",
              }}
            />
            <h2
              style={{
                color: COLORS.surface,
                fontSize: "1.8rem",
                fontWeight: "700",
                margin: "0",
                fontFamily: FONTS.heading,
                position: "relative",
                zIndex: 1,
                textShadow: "0 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              {course ? "✏️ Editar Curso" : "✨ Crear Nuevo Curso"}
            </h2>
            <p
              style={{
                color: `${COLORS.surface}dd`,
                fontSize: "0.9rem",
                margin: "5px 0 0 0",
                fontFamily: FONTS.body,
                position: "relative",
                zIndex: 1,
              }}
            >
              {course ? "Modifica los detalles del curso existente" : "Configura un nuevo curso para la plataforma"}
            </p>
          </div>

          {/* Contenido del modal */}
          <div
            style={{
              padding: "30px",
              maxHeight: "calc(95vh - 120px)",
              overflowY: "auto",
            }}
          >

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  color: COLORS.text,
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                📚 Título del Curso
              </label>
              <input
                type="text"
                value={formData.titulo}
                onChange={(e) =>
                  setFormData({ ...formData, titulo: e.target.value })
                }
                required
                placeholder="Ej: Desarrollo Web Full Stack con React"
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: `2px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  fontSize: "14px",
                  background: COLORS.surface,
                  transition: "all 0.3s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = COLORS.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = COLORS.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  color: COLORS.text,
                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                📝 Descripción del Curso
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                required
                rows="4"
                placeholder="Describe el contenido, objetivos y beneficios del curso..."
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: `2px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  fontSize: "14px",
                  resize: "vertical",
                  background: COLORS.surface,
                  transition: "all 0.3s ease",
                  fontFamily: FONTS.body,
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = COLORS.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${COLORS.primary}20`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = COLORS.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                marginBottom: "15px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    color: COLORS.text,
                    fontWeight: "500",
                  }}
                >
                  Duración (horas)
                </label>
                <input
                  type="number"
                  value={formData.duracion}
                  onChange={(e) =>
                    setFormData({ ...formData, duracion: e.target.value })
                  }
                  required
                  min="1"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: BORDER_RADIUS.md,
                    fontSize: "14px",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    color: COLORS.text,
                    fontWeight: "500",
                  }}
                >
                  Precio
                </label>
                <input
                  type="number"
                  value={formData.precio}
                  onChange={(e) =>
                    setFormData({ ...formData, precio: e.target.value })
                  }
                  required
                  min="0"
                  step="0.01"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: BORDER_RADIUS.md,
                    fontSize: "14px",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "15px",
                marginBottom: "15px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    color: COLORS.text,
                    fontWeight: "500",
                  }}
                >
                  Nivel
                </label>
                <select
                  value={formData.nivel}
                  onChange={(e) =>
                    setFormData({ ...formData, nivel: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: BORDER_RADIUS.md,
                    fontSize: "14px",
                  }}
                >
                  <option value="principiante">Principiante</option>
                  <option value="intermedio">Intermedio</option>
                  <option value="avanzado">Avanzado</option>
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    color: COLORS.text,
                    fontWeight: "500",
                  }}
                >
                  Estado
                </label>
                <select
                  value={formData.estado}
                  onChange={(e) =>
                    setFormData({ ...formData, estado: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: BORDER_RADIUS.md,
                    fontSize: "14px",
                  }}
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                  <option value="borrador">Borrador</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  color: COLORS.text,
                  fontWeight: "500",
                }}
              >
                Instructor
              </label>
              <select
                value={formData.instructor_id}
                onChange={(e) =>
                  setFormData({ ...formData, instructor_id: e.target.value })
                }
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.md,
                  fontSize: "14px",
                }}
              >
                <option value="">Seleccionar instructor</option>
                {professors.map((professor) => (
                  <option key={professor.id} value={professor.id}>
                    {professor.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sección de imagen mejorada */}
            <div style={{ marginBottom: "30px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "15px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "12px",
                    boxShadow: SHADOWS.md,
                  }}
                >
                  <span style={{ color: COLORS.surface, fontSize: "18px" }}>🖼️</span>
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      color: COLORS.text,
                      fontWeight: "600",
                      fontSize: "16px",
                      marginBottom: "2px",
                    }}
                  >
                    Imagen del Curso
                  </label>
                  <span
                    style={{
                      color: COLORS.textSecondary,
                      fontSize: "13px",
                    }}
                  >
                    La imagen que aparecerá en el catálogo
                  </span>
                </div>
              </div>

              {/* Vista previa mejorada */}
              {imagenSubida && (
                <div
                  style={{
                    marginBottom: "20px",
                    background: `linear-gradient(135deg, ${COLORS.surface} 0%, ${COLORS.surface}dd 100%)`,
                    borderRadius: BORDER_RADIUS.lg,
                    padding: "20px",
                    border: `2px solid ${COLORS.primary}30`,
                    boxShadow: SHADOWS.md,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      background: `${COLORS.primary}dd`,
                      color: COLORS.surface,
                      padding: "4px 8px",
                      borderRadius: BORDER_RADIUS.sm,
                      fontSize: "11px",
                      fontWeight: "600",
                    }}
                  >
                    Vista Previa
                  </div>
                  
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        width: "100%",
                        height: "200px",
                        borderRadius: BORDER_RADIUS.lg,
                        overflow: "hidden",
                        boxShadow: SHADOWS.lg,
                        border: `3px solid ${COLORS.primary}`,
                        position: "relative",
                      }}
                    >
                      <img
                        src={imagenSubida}
                        alt="Vista previa del curso"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        onLoad={() => console.log("Imagen cargada exitosamente:", imagenSubida)}
                        onError={(e) => {
                          console.error("Error al cargar imagen:", e);
                          console.error("URL de la imagen:", imagenSubida);
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: "0",
                          left: "0",
                          right: "0",
                          background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                          padding: "15px",
                          color: COLORS.surface,
                        }}
                      >
                        <div style={{ fontSize: "14px", fontWeight: "600" }}>
                          {formData.titulo || "Título del Curso"}
                        </div>
                        <div style={{ fontSize: "12px", opacity: 0.9 }}>
                          {formData.precio ? `$${formData.precio}` : "Precio"}
                        </div>
                      </div>
                    </div>
                    
                    <div
                      style={{
                        marginTop: "10px",
                        fontSize: "12px",
                        color: COLORS.textSecondary,
                        wordBreak: "break-all",
                        background: `${COLORS.primary}10`,
                        padding: "8px",
                        borderRadius: BORDER_RADIUS.sm,
                      }}
                    >
                      📎 {imagenSubida}
                    </div>
                  </div>
                </div>
              )}

              {/* Componente de subida de archivos */}
              <div
                style={{
                  background: `${COLORS.primary}05`,
                  borderRadius: BORDER_RADIUS.lg,
                  padding: "20px",
                  border: `2px dashed ${COLORS.primary}30`,
                }}
              >
                <FileUpload
                  type="course"
                  onUploadSuccess={handleImageUpload}
                  onUploadError={handleUploadError}
                  maxSize={2048} // 2MB
                  style={{
                    marginBottom: "15px",
                  }}
                />

                {/* Mensajes de estado mejorados */}
                {uploadSuccess && (
                  <div
                    style={{
                      background: `${COLORS.success}15`,
                      border: `1px solid ${COLORS.success}`,
                      color: COLORS.success,
                      padding: "12px 16px",
                      borderRadius: BORDER_RADIUS.md,
                      marginBottom: "15px",
                      fontSize: "14px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ marginRight: "8px", fontSize: "16px" }}>✅</span>
                    {uploadSuccess}
                  </div>
                )}

                {uploadError && (
                  <div
                    style={{
                      background: `${COLORS.error}15`,
                      border: `1px solid ${COLORS.error}`,
                      color: COLORS.error,
                      padding: "12px 16px",
                      borderRadius: BORDER_RADIUS.md,
                      marginBottom: "15px",
                      fontSize: "14px",
                      fontWeight: "500",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ marginRight: "8px", fontSize: "16px" }}>❌</span>
                    {uploadError}
                  </div>
                )}

                <div
                  style={{
                    background: `${COLORS.primary}10`,
                    borderRadius: BORDER_RADIUS.md,
                    padding: "15px",
                    marginTop: "15px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
                    <span style={{ marginRight: "8px", fontSize: "16px" }}>📝</span>
                    <strong style={{ color: COLORS.text }}>Especificaciones:</strong>
                  </div>
                  <ul style={{ margin: "0", paddingLeft: "20px", color: COLORS.textSecondary, fontSize: "13px" }}>
                    <li>Formatos: JPG, PNG, GIF</li>
                    <li>Tamaño máximo: 2MB</li>
                    <li>Relación recomendada: 16:9</li>
                    <li>Resolución mínima: 800x450px</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Botones de acción mejorados */}
            <div
              style={{
                display: "flex",
                gap: "15px",
                justifyContent: "flex-end",
                marginTop: "30px",
                paddingTop: "20px",
                borderTop: `1px solid ${COLORS.border}`,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setImagenSubida(null);
                  setUploadSuccess("");
                  setUploadError("");
                  onClose();
                }}
                style={{
                  padding: "12px 24px",
                  background: `${COLORS.textSecondary}20`,
                  color: COLORS.text,
                  border: `2px solid ${COLORS.textSecondary}`,
                  borderRadius: BORDER_RADIUS.lg,
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = COLORS.textSecondary;
                  e.target.style.color = COLORS.surface;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = `${COLORS.textSecondary}20`;
                  e.target.style.color = COLORS.text;
                }}
              >
                <span>❌</span>
                Cancelar
              </button>
              <button
                type="submit"
                style={{
                  padding: "12px 24px",
                  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                  color: COLORS.surface,
                  border: "none",
                  borderRadius: BORDER_RADIUS.lg,
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "700",
                  boxShadow: SHADOWS.md,
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = SHADOWS.lg;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = SHADOWS.md;
                }}
              >
                <span>{course ? "💾" : "✨"}</span>
                {course ? "Actualizar Curso" : "Crear Curso"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const getStatusDisplayName = (status) => {
    const statusNames = {
      activo: "Activo",
      inactivo: "Inactivo",
      borrador: "Borrador",
    };
    return statusNames[status] || status;
  };

  const getStatusColor = (status) => {
    const statusColors = {
      activo: COLORS.success,
      inactivo: COLORS.error,
      borrador: COLORS.warning,
    };
    return statusColors[status] || COLORS.textSecondary;
  };

  const getLevelDisplayName = (level) => {
    const levelNames = {
      principiante: "Principiante",
      intermedio: "Intermedio",
      avanzado: "Avanzado",
    };
    return levelNames[level] || level;
  };

  return (
    <div
      style={{
        padding: "30px",
        background: COLORS.background,
        minHeight: "calc(100vh - 70px)",
        fontFamily: FONTS.main,
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "30px",
          }}
        >
          <div>
            <h1
              style={{
                color: COLORS.text,
                fontSize: "2rem",
                fontWeight: "700",
                marginBottom: "8px",
                fontFamily: FONTS.heading,
              }}
            >
              Gestión de Cursos
            </h1>
            <p
              style={{
                color: COLORS.textSecondary,
                fontSize: "1rem",
              }}
            >
              Administra todos los cursos de la plataforma
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "12px 24px",
              background: COLORS.primary,
              color: COLORS.surface,
              border: "none",
              borderRadius: BORDER_RADIUS.md,
              fontWeight: "600",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            + Nuevo Curso
          </button>
        </div>

        {/* Filtros */}
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            padding: "20px",
            marginBottom: "20px",
            boxShadow: SHADOWS.md,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "15px",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  color: COLORS.text,
                  fontWeight: "500",
                }}
              >
                Buscar
              </label>
              <input
                type="text"
                placeholder="Título del curso..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.md,
                  fontSize: "14px",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  color: COLORS.text,
                  fontWeight: "500",
                }}
              >
                Vista
              </label>
                              <button
                  onClick={async () => {
                    if (showAllCourses) {
                      setShowAllCourses(false);
                      setCurrentPage(1);
                    } else {
                      setShowAllCourses(true);
                      await fetchAllCourses();
                    }
                  }}
                  disabled={loadingAllCourses}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: loadingAllCourses 
                      ? COLORS.textSecondary 
                      : (showAllCourses ? COLORS.secondary : COLORS.primary),
                    color: COLORS.surface,
                    border: "none",
                    borderRadius: BORDER_RADIUS.md,
                    fontWeight: "600",
                    cursor: loadingAllCourses ? "not-allowed" : "pointer",
                    fontSize: "14px",
                  }}
                >
                  {loadingAllCourses 
                    ? "Cargando..." 
                    : (showAllCourses ? "Vista Paginada" : "Ver Todos los Cursos")
                  }
                </button>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  color: COLORS.text,
                  fontWeight: "500",
                }}
              >
                Filtrar por Estado
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.md,
                  fontSize: "14px",
                }}
              >
                <option value="">Todos los estados</option>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
                <option value="borrador">Borrador</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tarjetas de cursos como acciones rápidas */}
        {!loading && Array.isArray(courses) && courses.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
              margin: "30px 0",
            }}
          >
            {courses.map((course) => (
              <div
                key={course.id}
                style={{
                  background: COLORS.surface,
                  borderRadius: BORDER_RADIUS.xl,
                  boxShadow: SHADOWS.lg,
                  border: `1px solid ${COLORS.border}`,
                  cursor: "pointer",
                  transition: "0.2s",
                  padding: 24,
                }}
                onClick={() => navigate(`/admin/cursos/${course.id}`)}
              >
                <img
                  src={
                    course.imagen_url ||
                    "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074"
                  }
                  alt={course.titulo}
                  style={{
                    width: "100%",
                    height: 120,
                    objectFit: "cover",
                    borderRadius: BORDER_RADIUS.md,
                    marginBottom: 12,
                  }}
                  loading="lazy"
                />
                <h3
                  style={{
                    color: COLORS.text,
                    fontWeight: 600,
                    fontSize: 18,
                    marginBottom: 8,
                  }}
                >
                  {course.titulo}
                </h3>
                <div style={{ color: COLORS.textSecondary, fontSize: 14 }}>
                  {course.descripcion}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tabla de cursos */}
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            overflow: "hidden",
            boxShadow: SHADOWS.md,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {loading ? (
            <div
              style={{
                padding: "40px",
                textAlign: "center",
                color: COLORS.textSecondary,
              }}
            >
              Cargando cursos...
            </div>
          ) : (
            <>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: COLORS.background,
                      borderBottom: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Curso
                    </th>
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Instructor
                    </th>
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Nivel
                    </th>
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Estado
                    </th>
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "left",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Precio
                    </th>
                    <th
                      style={{
                        padding: "15px",
                        textAlign: "center",
                        fontWeight: "600",
                        color: COLORS.text,
                      }}
                    >
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(showAllCourses ? allCourses : courses) && (showAllCourses ? allCourses : courses).map((course) => (
                    <tr
                      key={course.id}
                      style={{
                        borderBottom: `1px solid ${COLORS.border}`,
                      }}
                    >
                      <td style={{ padding: "15px" }}>
                        <div>
                          <div
                            style={{
                              color: COLORS.text,
                              fontWeight: "600",
                              marginBottom: "5px",
                            }}
                          >
                            {course.titulo}
                          </div>
                          <div
                            style={{
                              color: COLORS.textSecondary,
                              fontSize: "0.9rem",
                              maxWidth: "300px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {course.descripcion}
                          </div>
                        </div>
                      </td>
                      <td
                        style={{ padding: "15px", color: COLORS.textSecondary }}
                      >
                        {course.instructor?.name || "Sin asignar"}
                      </td>
                      <td style={{ padding: "15px" }}>
                        <span
                          style={{
                            padding: "4px 8px",
                            borderRadius: BORDER_RADIUS.sm,
                            fontSize: "0.8rem",
                            fontWeight: "500",
                            background: COLORS.accent,
                            color: COLORS.surface,
                          }}
                        >
                          {getLevelDisplayName(course.nivel)}
                        </span>
                      </td>
                      <td style={{ padding: "15px" }}>
                        <span
                          style={{
                            padding: "4px 8px",
                            borderRadius: BORDER_RADIUS.sm,
                            fontSize: "0.8rem",
                            fontWeight: "500",
                            background: getStatusColor(course.estado),
                            color: COLORS.surface,
                          }}
                        >
                          {getStatusDisplayName(course.estado)}
                        </span>
                      </td>
                      <td
                        style={{ padding: "15px", color: COLORS.textSecondary }}
                      >
                        ${course.precio}
                      </td>
                      <td style={{ padding: "15px", textAlign: "center" }}>
                        <div
                          style={{
                            display: "flex",
                            gap: "5px",
                            justifyContent: "center",
                          }}
                        >
                          <button
                            onClick={() => {
                              setEditingCourse(course);
                              setShowModal(true);
                            }}
                            style={{
                              padding: "5px 10px",
                              background: COLORS.accent,
                              color: COLORS.surface,
                              border: "none",
                              borderRadius: BORDER_RADIUS.sm,
                              cursor: "pointer",
                              fontSize: "0.8rem",
                            }}
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(course.id)}
                            style={{
                              padding: "5px 10px",
                              background: COLORS.error,
                              color: COLORS.surface,
                              border: "none",
                              borderRadius: BORDER_RADIUS.sm,
                              cursor: "pointer",
                              fontSize: "0.8rem",
                            }}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Paginación o Contador */}
              {showAllCourses ? (
                <div
                  style={{
                    padding: "20px",
                    display: "flex",
                    justifyContent: "center",
                    borderTop: `1px solid ${COLORS.border}`,
                  }}
                >
                  <span
                    style={{
                      padding: "8px 12px",
                      color: COLORS.text,
                      fontWeight: "600",
                    }}
                  >
                    Mostrando todos los {allCourses.length} cursos
                  </span>
                </div>
              ) : (
                totalPages > 1 && (
                  <div
                    style={{
                      padding: "20px",
                      display: "flex",
                      justifyContent: "center",
                      gap: "10px",
                      borderTop: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      style={{
                        padding: "8px 12px",
                        background:
                          currentPage === 1
                            ? COLORS.textSecondary
                            : COLORS.primary,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                        cursor: currentPage === 1 ? "not-allowed" : "pointer",
                      }}
                    >
                      Anterior
                    </button>
                    <span
                      style={{
                        padding: "8px 12px",
                        color: COLORS.text,
                      }}
                    >
                      Página {currentPage} de {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      style={{
                        padding: "8px 12px",
                        background:
                          currentPage === totalPages
                            ? COLORS.textSecondary
                            : COLORS.primary,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                        cursor:
                          currentPage === totalPages ? "not-allowed" : "pointer",
                      }}
                    >
                      Siguiente
                    </button>
                  </div>
                )
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <CourseModal
          course={editingCourse}
          onSave={editingCourse ? handleUpdateCourse : handleCreateCourse}
          onClose={() => {
            setShowModal(false);
            setEditingCourse(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminCourses;
