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
  const [showEditForm, setShowEditForm] = useState(false);
  const [editFormData, setEditFormData] = useState({});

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

  const handleEditCourse = (course) => {
    setEditFormData({
      titulo: course.titulo || "",
      descripcion: course.descripcion || "",
      duracion: course.duracion || "",
      nivel: course.nivel || "principiante",
      precio: course.precio || "",
      estado: course.estado || "activo",
      instructor_id: course.instructor_id || "",
      imagen_url: course.imagen_url || "",
    });
    setShowEditForm(true);
    setShowModal(false);
  };

  const handleUpdateCourseForm = async (e) => {
      e.preventDefault();
    try {
      await api.put(`/cursos/${editingCourse.id}`, editFormData);
      setShowEditForm(false);
      setEditFormData({});
      setEditingCourse(null);
      fetchCourses();
      alert("Curso actualizado exitosamente");
    } catch (error) {
      console.error("Error updating course:", error);
      alert("Error al actualizar el curso");
    }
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
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "5px",
                    color: COLORS.text,
                    fontWeight: "500",
                  }}
                >
                Actualizar Cursos
                </label>
              <button
                onClick={async () => {
                  try {
                    setLoading(true);
                    // Generar un número aleatorio para mostrar diferentes cursos
                    const randomPage = Math.floor(Math.random() * totalPages) + 1;
                    setCurrentPage(randomPage);
                    
                    // Forzar la actualización de cursos
                    const params = new URLSearchParams({
                      page: randomPage,
                      ...(searchTerm && { search: searchTerm }),
                      ...(statusFilter && { estado: statusFilter }),
                    });

                    const response = await api.get(`/cursos?${params}`);
                    const paginated = response.data.data;
                    if (paginated && Array.isArray(paginated.data)) {
                      setCourses(paginated.data);
                      setTotalPages(paginated.last_page);
                    }
                    
                    console.log(`Cursos actualizados - Página ${randomPage} de ${totalPages}`);
                  } catch (error) {
                    console.error("Error al actualizar cursos:", error);
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={loading}
                  style={{
                    width: "100%",
                    padding: "10px",
                  background: loading ? COLORS.textSecondary : COLORS.primary,
                  color: COLORS.surface,
                  border: "none",
                    borderRadius: BORDER_RADIUS.md,
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                    fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "14px" }}>
                  {loading ? "⏳" : "🔄"}
                </span>
                {loading ? "Actualizando..." : "Mostrar Otros Cursos"}
              </button>
            </div>
              </div>
            </div>

        {/* Tarjetas de cursos como acciones rápidas */}
        {!loading && Array.isArray(courses) && courses.length > 0 && (
          <div
                style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "25px",
              margin: "30px 0",
            }}
          >
            {courses.map((course, index) => (
              <div
                key={course.id}
                style={{
                  background: `linear-gradient(135deg, ${COLORS.surface} 0%, ${COLORS.surface}dd 100%)`,
                  borderRadius: BORDER_RADIUS.xl,
                  boxShadow: SHADOWS.lg,
                  border: `2px solid ${COLORS.border}`,
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  padding: 0,
                  overflow: "hidden",
                  position: "relative",
                  transform: "translateY(0)",
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-8px) scale(1.02)";
                  e.target.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
                  e.target.style.borderColor = COLORS.primary;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0) scale(1)";
                  e.target.style.boxShadow = SHADOWS.lg;
                  e.target.style.borderColor = COLORS.border;
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingCourse(course);
                  setShowModal(true);
                }}
              >
                {/* Badge de estado flotante */}
                <div
                  style={{
                    position: "absolute",
                    top: "15px",
                    right: "15px",
                    zIndex: 10,
                    background: getStatusColor(course.estado),
                    color: COLORS.surface,
                    padding: "6px 12px",
                    borderRadius: BORDER_RADIUS.full,
                    fontSize: "11px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  {getStatusDisplayName(course.estado)}
            </div>

                {/* Badge de nivel */}
                <div
                style={{
                    position: "absolute",
                    top: "15px",
                    left: "15px",
                    zIndex: 10,
                    background: COLORS.accent,
                    color: COLORS.surface,
                    padding: "6px 12px",
                    borderRadius: BORDER_RADIUS.full,
                    fontSize: "11px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                  }}
                >
                  {getLevelDisplayName(course.nivel)}
                </div>

                {/* Imagen con overlay */}
                <div
                  style={{
                    position: "relative",
                    height: "200px",
                    overflow: "hidden",
                    background: `linear-gradient(45deg, ${COLORS.primary}20, ${COLORS.secondary}20)`,
                  }}
                >
                  <img
                    src={
                      course.imagen_url ||
                      "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074"
                    }
                    alt={course.titulo}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                    onLoad={(e) => {
                      e.target.style.transform = "scale(1.1)";
                      setTimeout(() => {
                        e.target.style.transform = "scale(1)";
                      }, 300);
                    }}
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074";
                    }}
                  />
                  
                  {/* Overlay con gradiente */}
                  <div
                style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
                      height: "60px",
                    }}
                  />
                </div>

                {/* Contenido de la tarjeta */}
                <div
                  style={{
                    padding: "20px",
                    position: "relative",
                  }}
                >
                  {/* Título con efecto de gradiente */}
                  <h3
                  style={{
                      color: COLORS.text,
                      fontWeight: 700,
                      fontSize: "18px",
                      marginBottom: "8px",
                      lineHeight: "1.3",
                      background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {course.titulo}
                  </h3>

                  {/* Descripción */}
                  <div 
                style={{
                  color: COLORS.textSecondary,
                      fontSize: "14px",
                      lineHeight: "1.5",
                      marginBottom: "15px",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {course.descripcion}
            </div>

                  {/* Información adicional */}
            <div
              style={{
                display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "15px",
                    }}
                  >
                    {/* Instructor */}
                    <div
                style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "12px",
                  color: COLORS.surface,
                  fontWeight: "600",
                }}
              >
                        👨‍🏫
            </div>
                      <span
      style={{
                          fontSize: "12px",
                          color: COLORS.textSecondary,
                          fontWeight: "500",
                        }}
                      >
                        {course.instructor?.name || "Sin asignar"}
                      </span>
                    </div>

                    {/* Duración */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
                        gap: "6px",
          }}
        >
                      <span style={{ fontSize: "14px" }}>⏱️</span>
                      <span
              style={{
                          fontSize: "12px",
                color: COLORS.textSecondary,
                          fontWeight: "500",
              }}
            >
                        {course.duracion}h
                      </span>
          </div>
        </div>

                  {/* Precio destacado */}
        <div
          style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      background: `linear-gradient(135deg, ${COLORS.primary}15, ${COLORS.secondary}15)`,
            borderRadius: BORDER_RADIUS.lg,
                      border: `1px solid ${COLORS.primary}30`,
          }}
        >
                    <span
            style={{
                        fontSize: "12px",
                        color: COLORS.textSecondary,
                  fontWeight: "500",
                }}
              >
                      Precio del curso
                    </span>
                    <span
                style={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color: COLORS.primary,
                        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      ${course.precio}
                    </span>
        </div>

                  {/* Botón de acción */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingCourse(course);
                      setShowModal(true);
                    }}
                style={{
                      width: "100%",
                      marginTop: "15px",
                      padding: "12px 20px",
                      background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.secondary})`,
                      color: COLORS.surface,
                      border: "none",
                      borderRadius: BORDER_RADIUS.lg,
                      fontWeight: "600",
                      fontSize: "14px",
                  cursor: "pointer",
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 8px 16px rgba(0,0,0,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    <span>👁️</span>
                    Ver Detalles
                  </button>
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

      {/* Modal de detalles del curso */}
      {showModal && (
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
                {editingCourse ? "👁️ Detalles del Curso" : "✨ Crear Nuevo Curso"}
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
                {editingCourse ? "Información completa del curso seleccionado" : "Configura un nuevo curso para la plataforma"}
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
              {editingCourse ? (
                <div>
                  {/* Imagen del curso */}
                  <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <img
                      src={editingCourse.imagen_url || "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=2074"}
                      alt={editingCourse.titulo}
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: BORDER_RADIUS.lg,
                        boxShadow: SHADOWS.lg,
                      }}
                    />
                  </div>

                  {/* Información del curso */}
                  <div style={{ marginBottom: "20px" }}>
                    <h3 style={{ color: COLORS.text, fontSize: "1.5rem", marginBottom: "10px" }}>
                      {editingCourse.titulo}
                    </h3>
                    <p style={{ color: COLORS.textSecondary, lineHeight: "1.6" }}>
                      {editingCourse.descripcion}
                    </p>
                  </div>

                  {/* Detalles técnicos */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "20px" }}>
                    <div style={{ background: `${COLORS.primary}10`, padding: "15px", borderRadius: BORDER_RADIUS.md }}>
                      <strong style={{ color: COLORS.text }}>Instructor:</strong>
                      <p style={{ color: COLORS.textSecondary, margin: "5px 0 0 0" }}>
                        {editingCourse.instructor?.name || "Sin asignar"}
                      </p>
                    </div>
                    <div style={{ background: `${COLORS.secondary}10`, padding: "15px", borderRadius: BORDER_RADIUS.md }}>
                      <strong style={{ color: COLORS.text }}>Nivel:</strong>
                      <p style={{ color: COLORS.textSecondary, margin: "5px 0 0 0" }}>
                        {getLevelDisplayName(editingCourse.nivel)}
                      </p>
                    </div>
                    <div style={{ background: `${COLORS.accent}10`, padding: "15px", borderRadius: BORDER_RADIUS.md }}>
                      <strong style={{ color: COLORS.text }}>Duración:</strong>
                      <p style={{ color: COLORS.textSecondary, margin: "5px 0 0 0" }}>
                        {editingCourse.duracion} horas
                      </p>
                    </div>
                    <div style={{ background: `${COLORS.success}10`, padding: "15px", borderRadius: BORDER_RADIUS.md }}>
                      <strong style={{ color: COLORS.text }}>Precio:</strong>
                      <p style={{ color: COLORS.textSecondary, margin: "5px 0 0 0" }}>
                        ${editingCourse.precio}
                      </p>
                    </div>
                  </div>

                  {/* Estado */}
                  <div style={{ marginBottom: "20px" }}>
                    <strong style={{ color: COLORS.text }}>Estado:</strong>
                    <span
                      style={{
                        marginLeft: "10px",
                        padding: "4px 12px",
                        borderRadius: BORDER_RADIUS.sm,
                        fontSize: "0.9rem",
                        fontWeight: "500",
                        background: getStatusColor(editingCourse.estado),
                        color: COLORS.surface,
                      }}
                    >
                      {getStatusDisplayName(editingCourse.estado)}
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: "40px" }}>
                  <h3 style={{ color: COLORS.text, marginBottom: "10px" }}>Crear Nuevo Curso</h3>
                  <p style={{ color: COLORS.textSecondary }}>Aquí puedes crear un nuevo curso para la plataforma.</p>
                </div>
              )}

              {/* Botones de acción */}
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
                  onClick={() => {
            setShowModal(false);
            setEditingCourse(null);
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
                >
                  <span>❌</span>
                  Cerrar
                </button>
                {editingCourse && (
                  <button
                    onClick={() => handleEditCourse(editingCourse)}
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
                  >
                    <span>✏️</span>
                    Editar Curso
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de formulario de edición */}
      {showEditForm && (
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
                ✏️ Editar Curso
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
                Modifica los detalles del curso existente
              </p>
            </div>

            {/* Contenido del formulario */}
            <div
              style={{
                padding: "30px",
                maxHeight: "calc(95vh - 120px)",
                overflowY: "auto",
              }}
            >
              <form onSubmit={handleUpdateCourseForm}>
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
                    value={editFormData.titulo}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, titulo: e.target.value })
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
                    value={editFormData.descripcion}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, descripcion: e.target.value })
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
                      value={editFormData.duracion}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, duracion: e.target.value })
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
                      value={editFormData.precio}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, precio: e.target.value })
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
                      value={editFormData.nivel}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, nivel: e.target.value })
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
                      value={editFormData.estado}
                      onChange={(e) =>
                        setEditFormData({ ...editFormData, estado: e.target.value })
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
                    value={editFormData.instructor_id}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, instructor_id: e.target.value })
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

                <div style={{ marginBottom: "15px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "5px",
                      color: COLORS.text,
                      fontWeight: "500",
                    }}
                  >
                    URL de la imagen
                  </label>
                  <input
                    type="url"
                    value={editFormData.imagen_url}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, imagen_url: e.target.value })
                    }
                    placeholder="https://ejemplo.com/imagen.jpg"
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: BORDER_RADIUS.md,
                      fontSize: "14px",
                    }}
                  />
                </div>

                {/* Botones de acción */}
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
                      setShowEditForm(false);
                      setEditFormData({});
                      setEditingCourse(null);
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
                  >
                    <span>💾</span>
                    Actualizar Curso
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCourses;