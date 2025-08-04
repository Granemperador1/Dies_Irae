import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/axiosConfig";
import {
  COLORS,
  FONTS,
  SHADOWS,
  BORDER_RADIUS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
  TRANSITIONS,
} from "../theme/branding/branding";
import Mascota from "../theme/branding/Mascota";
import ContenidoLeccion from "../components/ContenidoLeccion";
import ModalRecurso from "../components/ModalRecurso";

const EstudianteCursoDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  
  const [curso, setCurso] = useState(null);
  const [lecciones, setLecciones] = useState([]);
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("lecciones");
  const [selectedLeccion, setSelectedLeccion] = useState(null);
  const [selectedTarea, setSelectedTarea] = useState(null);
  const [showLeccionModal, setShowLeccionModal] = useState(false);
  const [showTareaModal, setShowTareaModal] = useState(false);
  const [selectedRecurso, setSelectedRecurso] = useState(null);
  const [showRecursoModal, setShowRecursoModal] = useState(false);

  useEffect(() => {
    fetchCursoDetalle();
  }, [id]);

  const fetchCursoDetalle = async () => {
    try {
      setLoading(true);
      setError(null);

      // Obtener detalles del curso
      const cursoResponse = await api.get(`/cursos/${id}`);
      console.log('Curso response:', cursoResponse.data);
      setCurso(cursoResponse.data);

      // Obtener lecciones del curso
      const leccionesResponse = await api.get(`/cursos/${id}/lecciones`);
      console.log('Lecciones response:', leccionesResponse.data);
      // Las lecciones usan response()->json(['data' => $lecciones])
      setLecciones(Array.isArray(leccionesResponse.data.data) ? leccionesResponse.data.data : []);

      // Obtener tareas del curso
      const tareasResponse = await api.get(`/cursos/${id}/tareas`);
      console.log('Tareas response:', tareasResponse.data);
      // Las tareas usan successResponse($tareas) que devuelve {success, message, data}
      setTareas(Array.isArray(tareasResponse.data.data) ? tareasResponse.data.data : []);

    } catch (error) {
      console.error("Error fetching curso detalle:", error);
      console.error("Error response:", error.response);
      setError(`Error al cargar el curso: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLeccionClick = (leccion) => {
    setSelectedLeccion(leccion);
    setShowLeccionModal(true);
  };

  const handleTareaClick = (tarea) => {
    setSelectedTarea(tarea);
    setShowTareaModal(true);
  };

  const handleRecursoClick = (recurso) => {
    setSelectedRecurso(recurso);
    setShowRecursoModal(true);
  };

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "60vh",
        flexDirection: "column",
        gap: SPACING[4]
      }}>
        <Mascota width={80} height={80} />
        <div style={{ color: COLORS.textSecondary }}>Cargando curso...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "60vh",
        flexDirection: "column",
        gap: SPACING[4]
      }}>
        <Mascota width={80} height={80} />
        <div style={{ color: "#ef4444" }}>{error}</div>
        <button
          onClick={() => navigate("/estudiante/dashboard")}
          style={{
            background: COLORS.primary,
            color: COLORS.surface,
            border: "none",
            borderRadius: BORDER_RADIUS.md,
            padding: `${SPACING[3]} ${SPACING[6]}`,
            cursor: "pointer",
          }}
        >
          Volver al Dashboard
        </button>
      </div>
    );
  }

  if (!curso) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "60vh",
        flexDirection: "column",
        gap: SPACING[4]
      }}>
        <Mascota width={80} height={80} />
        <div style={{ color: COLORS.textSecondary }}>Curso no encontrado</div>
        <button
          onClick={() => navigate("/estudiante/dashboard")}
          style={{
            background: COLORS.primary,
            color: COLORS.surface,
            border: "none",
            borderRadius: BORDER_RADIUS.md,
            padding: `${SPACING[3]} ${SPACING[6]}`,
            cursor: "pointer",
          }}
        >
          Volver al Dashboard
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: SPACING[6], maxWidth: 1200, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        gap: SPACING[4], 
        marginBottom: SPACING[8],
        flexWrap: "wrap"
      }}>
        <button
          onClick={() => navigate("/estudiante/dashboard")}
          style={{
            background: "transparent",
            border: "none",
            fontSize: "24px",
            cursor: "pointer",
            color: COLORS.textSecondary,
          }}
        >
          ←
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontSize: FONT_SIZES["3xl"],
            fontWeight: FONT_WEIGHTS.bold,
            color: COLORS.text,
            marginBottom: SPACING[2],
          }}>
            {curso.titulo}
          </h1>
          <p style={{
            color: COLORS.textSecondary,
            fontSize: FONT_SIZES.lg,
          }}>
            {curso.descripcion}
          </p>
        </div>
      </div>

      {/* Información del curso */}
      <div style={{
        background: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING[6],
        marginBottom: SPACING[6],
        boxShadow: SHADOWS.md,
      }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: SPACING[4] }}>
          <div>
            <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING[1] }}>Instructor</div>
            <div style={{ fontWeight: FONT_WEIGHTS.medium }}>{curso.instructor?.name || "No asignado"}</div>
          </div>
          <div>
            <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING[1] }}>Duración</div>
            <div style={{ fontWeight: FONT_WEIGHTS.medium }}>{curso.duracion || "No especificada"}</div>
          </div>
          <div>
            <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING[1] }}>Lecciones</div>
            <div style={{ fontWeight: FONT_WEIGHTS.medium }}>{lecciones.length}</div>
          </div>
          <div>
            <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, marginBottom: SPACING[1] }}>Tareas</div>
            <div style={{ fontWeight: FONT_WEIGHTS.medium }}>{tareas.length}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: SPACING[6] }}>
        <div style={{ display: "flex", gap: SPACING[1], borderBottom: `1px solid ${COLORS.border}` }}>
          <button
            onClick={() => setActiveTab("lecciones")}
            style={{
              background: "transparent",
              border: "none",
              padding: `${SPACING[3]} ${SPACING[6]}`,
              cursor: "pointer",
              borderBottom: activeTab === "lecciones" ? `2px solid ${COLORS.primary}` : "none",
              color: activeTab === "lecciones" ? COLORS.primary : COLORS.textSecondary,
              fontWeight: FONT_WEIGHTS.medium,
            }}
          >
            Lecciones ({lecciones.length})
          </button>
          <button
            onClick={() => setActiveTab("tareas")}
            style={{
              background: "transparent",
              border: "none",
              padding: `${SPACING[3]} ${SPACING[6]}`,
              cursor: "pointer",
              borderBottom: activeTab === "tareas" ? `2px solid ${COLORS.primary}` : "none",
              color: activeTab === "tareas" ? COLORS.primary : COLORS.textSecondary,
              fontWeight: FONT_WEIGHTS.medium,
            }}
          >
            Tareas ({tareas.length})
          </button>
        </div>
      </div>

      {/* Contenido de tabs */}
      {activeTab === "lecciones" && (
        <div>
          {lecciones.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: SPACING[8],
              color: COLORS.textSecondary,
            }}>
              <Mascota width={60} height={60} />
              <div style={{ marginTop: SPACING[4] }}>No hay lecciones disponibles aún</div>
            </div>
          ) : (
            <div style={{ display: "grid", gap: SPACING[4] }}>
              {Array.isArray(lecciones) && lecciones.map((leccion, index) => (
                <div
                  key={leccion.id}
                  style={{
                    background: COLORS.surface,
                    borderRadius: BORDER_RADIUS.lg,
                    padding: SPACING[4],
                    cursor: "pointer",
                    transition: TRANSITIONS.base,
                    border: `1px solid ${COLORS.border}`,
                  }}
                  onClick={() => handleLeccionClick(leccion)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = SHADOWS.lg;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = SHADOWS.md;
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: SPACING[3] }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: COLORS.primary,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: COLORS.surface,
                      fontWeight: FONT_WEIGHTS.bold,
                    }}>
                      {index + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: FONT_SIZES.lg,
                        fontWeight: FONT_WEIGHTS.semibold,
                        color: COLORS.text,
                        marginBottom: SPACING[1],
                      }}>
                        {leccion.titulo}
                      </h3>
                      <p style={{
                        color: COLORS.textSecondary,
                        fontSize: FONT_SIZES.sm,
                      }}>
                        {leccion.descripcion || "Sin descripción"}
                      </p>
                    </div>
                    <div style={{ color: COLORS.textSecondary }}>→</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "tareas" && (
        <div>
          {tareas.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: SPACING[8],
              color: COLORS.textSecondary,
            }}>
              <Mascota width={60} height={60} />
              <div style={{ marginTop: SPACING[4] }}>No hay tareas disponibles aún</div>
            </div>
          ) : (
            <div style={{ display: "grid", gap: SPACING[4] }}>
              {Array.isArray(tareas) && tareas.map((tarea) => (
                <div
                  key={tarea.id}
                  style={{
                    background: COLORS.surface,
                    borderRadius: BORDER_RADIUS.lg,
                    padding: SPACING[4],
                    cursor: "pointer",
                    transition: TRANSITIONS.base,
                    border: `1px solid ${COLORS.border}`,
                  }}
                  onClick={() => handleTareaClick(tarea)}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = SHADOWS.lg;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = SHADOWS.md;
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: SPACING[3] }}>
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: COLORS.accent,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: COLORS.surface,
                      fontWeight: FONT_WEIGHTS.bold,
                    }}>
                      📝
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: FONT_SIZES.lg,
                        fontWeight: FONT_WEIGHTS.semibold,
                        color: COLORS.text,
                        marginBottom: SPACING[1],
                      }}>
                        {tarea.titulo}
                      </h3>
                      <p style={{
                        color: COLORS.textSecondary,
                        fontSize: FONT_SIZES.sm,
                      }}>
                        {tarea.descripcion || "Sin descripción"}
                      </p>
                      <div style={{ 
                        display: "flex", 
                        gap: SPACING[4], 
                        marginTop: SPACING[2],
                        fontSize: FONT_SIZES.sm,
                        color: COLORS.textSecondary,
                      }}>
                        <span>Fecha límite: {new Date(tarea.fecha_limite).toLocaleDateString()}</span>
                        <span>Puntos: {tarea.puntos}</span>
                      </div>
                    </div>
                    <div style={{ color: COLORS.textSecondary }}>→</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal de Lección */}
      {showLeccionModal && selectedLeccion && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: COLORS.overlay,
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: SPACING[5],
          }}
        >
          <div
            style={{
              background: COLORS.surface,
              borderRadius: BORDER_RADIUS.lg,
              padding: SPACING[6],
              maxWidth: 800,
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              position: "relative",
              boxShadow: SHADOWS.xl,
            }}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => {
                setShowLeccionModal(false);
                setSelectedLeccion(null);
              }}
              style={{
                position: "absolute",
                top: SPACING[4],
                right: SPACING[4],
                background: "none",
                border: "none",
                fontSize: "24px",
                cursor: "pointer",
                color: COLORS.textSecondary,
                zIndex: 1,
              }}
            >
              ×
            </button>

            {/* Contenido del modal */}
            <div style={{ marginTop: SPACING[2] }}>
              <div style={{ textAlign: "center", marginBottom: SPACING[6] }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: COLORS.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  marginBottom: SPACING[4],
                  color: COLORS.surface,
                  fontSize: FONT_SIZES["2xl"],
                  fontWeight: FONT_WEIGHTS.bold,
                }}>
                  {selectedLeccion.orden}
                </div>
                <h2
                  style={{
                    fontSize: FONT_SIZES["2xl"],
                    fontWeight: FONT_WEIGHTS.bold,
                    color: COLORS.text,
                    marginBottom: SPACING[2],
                  }}
                >
                  {selectedLeccion.titulo}
                </h2>
                <p
                  style={{
                    color: COLORS.textSecondary,
                    fontSize: FONT_SIZES.lg,
                    lineHeight: 1.6,
                  }}
                >
                  {selectedLeccion.descripcion}
                </p>
              </div>

              {/* Información de la lección */}
              <div style={{ marginBottom: SPACING[6] }}>
                <h3
                  style={{
                    fontSize: FONT_SIZES.xl,
                    fontWeight: FONT_WEIGHTS.semibold,
                    color: COLORS.text,
                    marginBottom: SPACING[4],
                  }}
                >
                  Contenido de la Lección
                </h3>
                <div style={{
                  background: COLORS.background,
                  borderRadius: BORDER_RADIUS.md,
                  padding: SPACING[6],
                  lineHeight: 1.8,
                  fontSize: FONT_SIZES.base,
                  color: COLORS.text,
                }}>
                  <ContenidoLeccion 
                    contenido={selectedLeccion.contenido} 
                    onRecursoClick={handleRecursoClick}
                  />
                </div>
              </div>

              {/* Información adicional */}
              <div style={{ marginBottom: SPACING[6] }}>
                <h3
                  style={{
                    fontSize: FONT_SIZES.xl,
                    fontWeight: FONT_WEIGHTS.semibold,
                    color: COLORS.text,
                    marginBottom: SPACING[4],
                  }}
                >
                  Información de la Lección
                </h3>
                <div style={{ display: "grid", gap: SPACING[3] }}>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Duración:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium }}>{selectedLeccion.duracion} minutos</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Orden:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium }}>Lección {selectedLeccion.orden}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Estado:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium, color: COLORS.accent }}>Activa</span>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div style={{ display: "flex", gap: SPACING[3], justifyContent: "center" }}>
                <button
                  onClick={() => {
                    setShowLeccionModal(false);
                    setSelectedLeccion(null);
                  }}
                  style={{
                    background: COLORS.primary,
                    color: COLORS.surface,
                    border: "none",
                    borderRadius: BORDER_RADIUS.md,
                    padding: `${SPACING[3]} ${SPACING[6]}`,
                    fontSize: FONT_SIZES.base,
                    fontWeight: FONT_WEIGHTS.semibold,
                    cursor: "pointer",
                    transition: TRANSITIONS.base,
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Tarea */}
      {showTareaModal && selectedTarea && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: COLORS.overlay,
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: SPACING[5],
          }}
        >
          <div
            style={{
              background: COLORS.surface,
              borderRadius: BORDER_RADIUS.lg,
              padding: SPACING[6],
              maxWidth: 800,
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              position: "relative",
              boxShadow: SHADOWS.xl,
            }}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => {
                setShowTareaModal(false);
                setSelectedTarea(null);
              }}
              style={{
                position: "absolute",
                top: SPACING[4],
                right: SPACING[4],
                background: "none",
                border: "none",
                fontSize: "24px",
                cursor: "pointer",
                color: COLORS.textSecondary,
                zIndex: 1,
              }}
            >
              ×
            </button>

            {/* Contenido del modal */}
            <div style={{ marginTop: SPACING[2] }}>
              <div style={{ textAlign: "center", marginBottom: SPACING[6] }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: COLORS.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  marginBottom: SPACING[4],
                  fontSize: "32px",
                }}>
                  📝
                </div>
                <h2
                  style={{
                    fontSize: FONT_SIZES["2xl"],
                    fontWeight: FONT_WEIGHTS.bold,
                    color: COLORS.text,
                    marginBottom: SPACING[2],
                  }}
                >
                  {selectedTarea.titulo}
                </h2>
                <p
                  style={{
                    color: COLORS.textSecondary,
                    fontSize: FONT_SIZES.lg,
                    lineHeight: 1.6,
                  }}
                >
                  {selectedTarea.descripcion}
                </p>
              </div>

              {/* Información de la tarea */}
              <div style={{ marginBottom: SPACING[6] }}>
                <h3
                  style={{
                    fontSize: FONT_SIZES.xl,
                    fontWeight: FONT_WEIGHTS.semibold,
                    color: COLORS.text,
                    marginBottom: SPACING[4],
                  }}
                >
                  Detalles de la Tarea
                </h3>
                <div style={{ display: "grid", gap: SPACING[3] }}>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Fecha límite:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium }}>{new Date(selectedTarea.fecha_limite).toLocaleDateString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Puntos:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium }}>{selectedTarea.puntos}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Tipo:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium }}>{selectedTarea.tipo}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: SPACING[3], background: COLORS.background, borderRadius: BORDER_RADIUS.sm }}>
                    <span style={{ color: COLORS.textSecondary }}>Estado:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.medium, color: COLORS.accent }}>Activa</span>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div style={{ display: "flex", gap: SPACING[3], justifyContent: "center" }}>
                <button
                  onClick={() => {
                    setShowTareaModal(false);
                    setSelectedTarea(null);
                  }}
                  style={{
                    background: COLORS.primary,
                    color: COLORS.surface,
                    border: "none",
                    borderRadius: BORDER_RADIUS.md,
                    padding: `${SPACING[3]} ${SPACING[6]}`,
                    fontSize: FONT_SIZES.base,
                    fontWeight: FONT_WEIGHTS.semibold,
                    cursor: "pointer",
                    transition: TRANSITIONS.base,
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Recurso */}
      <ModalRecurso
        isOpen={showRecursoModal}
        onClose={() => {
          setShowRecursoModal(false);
          setSelectedRecurso(null);
        }}
        recurso={selectedRecurso}
      />
    </div>
  );
};

export default EstudianteCursoDetalle; 