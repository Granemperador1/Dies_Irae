import React, { useState, useEffect } from "react";
import api from "../utils/axiosConfig";
import { useAuth } from "../context/AuthContext";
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

const AdminRecursosPanel = () => {
  const { usuario } = useAuth();
  const [recursos, setRecursos] = useState([]);
  const [multimedia, setMultimedia] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Estados para filtros y gestión
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroCurso, setFiltroCurso] = useState("todos");
  const [filtroUsuario, setFiltroUsuario] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [vistaActual, setVistaActual] = useState("recursos"); // recursos, multimedia, estadisticas
  
  // Estados para estadísticas
  const [stats, setStats] = useState({
    totalRecursos: 0,
    totalMultimedia: 0,
    recursosPorTipo: {},
    recursosPorCurso: {},
    recursosRecientes: [],
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchRecursos(),
        fetchMultimedia(),
        fetchCursos(),
        fetchUsuarios(),
        fetchStats(),
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  };

  const fetchRecursos = async () => {
    try {
      const response = await api.get("/recursos");
      setRecursos(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error fetching recursos:", error);
      setRecursos([]);
    }
  };

  const fetchMultimedia = async () => {
    try {
      const response = await api.get("/multimedia");
      setMultimedia(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error fetching multimedia:", error);
      setMultimedia([]);
    }
  };

  const fetchCursos = async () => {
    try {
      const response = await api.get("/cursos");
      setCursos(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error fetching cursos:", error);
      setCursos([]);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const response = await api.get("/usuarios");
      setUsuarios(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (error) {
      console.error("Error fetching usuarios:", error);
      setUsuarios([]);
    }
  };

  const fetchStats = async () => {
    try {
      // Calcular estadísticas basadas en los datos disponibles
      const recursosPorTipo = {};
      const recursosPorCurso = {};
      
      recursos.forEach(recurso => {
        recursosPorTipo[recurso.tipo] = (recursosPorTipo[recurso.tipo] || 0) + 1;
        if (recurso.curso) {
          recursosPorCurso[recurso.curso.titulo] = (recursosPorCurso[recurso.curso.titulo] || 0) + 1;
        }
      });

      setStats({
        totalRecursos: recursos.length,
        totalMultimedia: multimedia.length,
        recursosPorTipo,
        recursosPorCurso,
        recursosRecientes: recursos.slice(0, 5),
      });
    } catch (error) {
      console.error("Error calculating stats:", error);
    }
  };

  const handleAprobarRecurso = async (id) => {
    try {
      await api.put(`/recursos/${id}`, { estado: 'activo' });
      setSuccess("Recurso aprobado exitosamente");
      fetchRecursos();
    } catch (error) {
      console.error("Error aprobando recurso:", error);
      setError("Error al aprobar el recurso");
    }
  };

  const handleRechazarRecurso = async (id) => {
    try {
      await api.put(`/recursos/${id}`, { estado: 'inactivo' });
      setSuccess("Recurso rechazado exitosamente");
      fetchRecursos();
    } catch (error) {
      console.error("Error rechazando recurso:", error);
      setError("Error al rechazar el recurso");
    }
  };

  const handleDeleteRecurso = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este recurso?")) {
      return;
    }

    try {
      await api.delete(`/recursos/${id}`);
      setSuccess("Recurso eliminado exitosamente");
      fetchRecursos();
    } catch (error) {
      console.error("Error deleting recurso:", error);
      setError("Error al eliminar el recurso");
    }
  };

  const handleDeleteMultimedia = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este archivo multimedia?")) {
      return;
    }

    try {
      await api.delete(`/multimedia/${id}`);
      setSuccess("Archivo multimedia eliminado exitosamente");
      fetchMultimedia();
    } catch (error) {
      console.error("Error deleting multimedia:", error);
      setError("Error al eliminar el archivo multimedia");
    }
  };

  const getTipoIcon = (tipo) => {
    switch (tipo) {
      case 'video': return '🎥';
      case 'audio': return '🎵';
      case 'documento': return '📄';
      case 'imagen': return '🖼️';
      case 'enlace': return '🔗';
      default: return '📁';
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'activo': return '#10b981';
      case 'inactivo': return '#ef4444';
      case 'pendiente': return '#f59e0b';
      default: return COLORS.border;
    }
  };

  const getEstadoText = (estado) => {
    switch (estado) {
      case 'activo': return '✅ Activo';
      case 'inactivo': return '❌ Inactivo';
      case 'pendiente': return '⏳ Pendiente';
      default: return '❓ Desconocido';
    }
  };

  // Filtros
  const recursosFiltrados = recursos.filter(recurso => {
    const cumpleTipo = filtroTipo === "todos" || recurso.tipo === filtroTipo;
    const cumpleEstado = filtroEstado === "todos" || recurso.estado === filtroEstado;
    const cumpleCurso = filtroCurso === "todos" || recurso.curso_id == filtroCurso;
    const cumpleUsuario = filtroUsuario === "todos" || recurso.creador_id == filtroUsuario;
    const cumpleBusqueda = !busqueda || 
      recurso.titulo?.toLowerCase().includes(busqueda.toLowerCase()) ||
      recurso.descripcion?.toLowerCase().includes(busqueda.toLowerCase());
    
    return cumpleTipo && cumpleEstado && cumpleCurso && cumpleUsuario && cumpleBusqueda;
  });

  const multimediaFiltrada = multimedia.filter(item => {
    const cumpleTipo = filtroTipo === "todos" || item.tipo === filtroTipo;
    const cumpleBusqueda = !busqueda || 
      item.titulo?.toLowerCase().includes(busqueda.toLowerCase());
    
    return cumpleTipo && cumpleBusqueda;
  });

  if (loading) {
    return (
      <div
        style={{
          padding: SPACING[8],
          background: COLORS.background,
          minHeight: "100vh",
          fontFamily: FONTS.main,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Mascota width={80} height={80} />
        <div style={{ marginTop: SPACING[4], color: COLORS.textSecondary }}>
          Cargando gestión de recursos...
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: SPACING[8],
        background: COLORS.background,
        minHeight: "100vh",
        fontFamily: FONTS.main,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: SPACING[4], marginBottom: SPACING[6] }}>
        <Mascota width={60} height={60} />
        <div>
          <h1
            style={{
              color: COLORS.primary,
              fontSize: FONT_SIZES["3xl"],
              fontWeight: FONT_WEIGHTS.bold,
              marginBottom: SPACING[1],
            }}
          >
            Gestión de Recursos - Admin
          </h1>
          <p style={{ color: COLORS.textSecondary }}>
            Panel administrativo para gestionar todos los recursos del sistema
          </p>
        </div>
      </div>

      {error && (
        <div
          style={{
            background: COLORS.error,
            color: COLORS.surface,
            padding: SPACING[4],
            borderRadius: BORDER_RADIUS.md,
            marginBottom: SPACING[4],
          }}
        >
          {error}
        </div>
      )}

      {success && (
        <div
          style={{
            background: COLORS.success,
            color: COLORS.surface,
            padding: SPACING[4],
            borderRadius: BORDER_RADIUS.md,
            marginBottom: SPACING[4],
          }}
        >
          {success}
        </div>
      )}

      {/* Panel de navegación */}
      <div
        style={{
          background: COLORS.surface,
          padding: SPACING[4],
          borderRadius: BORDER_RADIUS.lg,
          boxShadow: SHADOWS.md,
          marginBottom: SPACING[6],
        }}
      >
        <div style={{ display: "flex", gap: SPACING[4], marginBottom: SPACING[4] }}>
          <button
            onClick={() => setVistaActual("recursos")}
            style={{
              padding: `${SPACING[3]} ${SPACING[6]}`,
              background: vistaActual === "recursos" ? COLORS.primary : "transparent",
              color: vistaActual === "recursos" ? COLORS.surface : COLORS.text,
              border: `1px solid ${COLORS.border}`,
              borderRadius: BORDER_RADIUS.md,
              fontWeight: FONT_WEIGHTS.semibold,
              cursor: "pointer",
              transition: TRANSITIONS.base,
            }}
          >
            📚 Recursos ({stats.totalRecursos})
          </button>
          <button
            onClick={() => setVistaActual("multimedia")}
            style={{
              padding: `${SPACING[3]} ${SPACING[6]}`,
              background: vistaActual === "multimedia" ? COLORS.primary : "transparent",
              color: vistaActual === "multimedia" ? COLORS.surface : COLORS.text,
              border: `1px solid ${COLORS.border}`,
              borderRadius: BORDER_RADIUS.md,
              fontWeight: FONT_WEIGHTS.semibold,
              cursor: "pointer",
              transition: TRANSITIONS.base,
            }}
          >
            🎥 Multimedia ({stats.totalMultimedia})
          </button>
          <button
            onClick={() => setVistaActual("estadisticas")}
            style={{
              padding: `${SPACING[3]} ${SPACING[6]}`,
              background: vistaActual === "estadisticas" ? COLORS.primary : "transparent",
              color: vistaActual === "estadisticas" ? COLORS.surface : COLORS.text,
              border: `1px solid ${COLORS.border}`,
              borderRadius: BORDER_RADIUS.md,
              fontWeight: FONT_WEIGHTS.semibold,
              cursor: "pointer",
              transition: TRANSITIONS.base,
            }}
          >
            📊 Estadísticas
          </button>
        </div>

        {/* Filtros */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: SPACING[4] }}>
          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Buscar
            </label>
            <input
              type="text"
              placeholder="Buscar recursos..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{
                width: "100%",
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Tipo
            </label>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              style={{
                width: "100%",
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            >
              <option value="todos">Todos los tipos</option>
              <option value="documento">📄 Documento</option>
              <option value="video">🎥 Video</option>
              <option value="audio">🎵 Audio</option>
              <option value="imagen">🖼️ Imagen</option>
              <option value="enlace">🔗 Enlace</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Estado
            </label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{
                width: "100%",
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            >
              <option value="todos">Todos los estados</option>
              <option value="activo">✅ Activo</option>
              <option value="inactivo">❌ Inactivo</option>
              <option value="pendiente">⏳ Pendiente</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Curso
            </label>
            <select
              value={filtroCurso}
              onChange={(e) => setFiltroCurso(e.target.value)}
              style={{
                width: "100%",
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            >
              <option value="todos">Todos los cursos</option>
              {Array.isArray(cursos) && cursos.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.titulo}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Contenido según vista actual */}
      {vistaActual === "recursos" && (
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            overflow: "hidden",
          }}
        >
          <div style={{ padding: SPACING[6], borderBottom: `1px solid ${COLORS.border}` }}>
            <h2
              style={{
                color: COLORS.text,
                fontSize: FONT_SIZES.xl,
                fontWeight: FONT_WEIGHTS.semibold,
                marginBottom: SPACING[2],
              }}
            >
              📚 Recursos del Sistema ({recursosFiltrados.length})
            </h2>
            <p style={{ color: COLORS.textSecondary }}>
              Gestiona todos los recursos educativos del sistema
            </p>
          </div>

          <div style={{ maxHeight: "600px", overflow: "auto" }}>
            {recursosFiltrados.length === 0 ? (
              <div
                style={{
                  padding: SPACING[8],
                  textAlign: "center",
                  color: COLORS.textSecondary,
                }}
              >
                <Mascota width={60} height={60} />
                <div style={{ marginTop: SPACING[4] }}>
                  No hay recursos que coincidan con los filtros
                </div>
              </div>
            ) : (
              recursosFiltrados.map((recurso) => (
                <div
                  key={recurso.id}
                  style={{
                    padding: SPACING[4],
                    borderBottom: `1px solid ${COLORS.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: SPACING[3], marginBottom: SPACING[2] }}>
                      <span style={{ fontSize: "24px" }}>{getTipoIcon(recurso.tipo)}</span>
                      <div>
                        <div style={{ fontWeight: FONT_WEIGHTS.semibold, color: COLORS.text }}>
                          {recurso.titulo}
                        </div>
                        <div style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                          {recurso.descripcion}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: SPACING[4], fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                      <span>Curso: {recurso.curso?.titulo || "Sin curso"}</span>
                      <span>Creado por: {recurso.creador?.name || "Desconocido"}</span>
                      <span>Creado: {recurso.created_at ? new Date(recurso.created_at).toLocaleDateString() : "N/A"}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: SPACING[3] }}>
                    <span
                      style={{
                        padding: `${SPACING[1]} ${SPACING[3]}`,
                        borderRadius: BORDER_RADIUS.sm,
                        background: getEstadoColor(recurso.estado),
                        color: COLORS.surface,
                        fontSize: FONT_SIZES.sm,
                        fontWeight: FONT_WEIGHTS.medium,
                      }}
                    >
                      {getEstadoText(recurso.estado)}
                    </span>

                    {recurso.estado === 'pendiente' && (
                      <>
                        <button
                          onClick={() => handleAprobarRecurso(recurso.id)}
                          style={{
                            padding: `${SPACING[2]} ${SPACING[3]}`,
                            background: COLORS.success,
                            color: COLORS.surface,
                            border: "none",
                            borderRadius: BORDER_RADIUS.sm,
                            cursor: "pointer",
                            fontSize: FONT_SIZES.sm,
                          }}
                        >
                          ✅ Aprobar
                        </button>
                        <button
                          onClick={() => handleRechazarRecurso(recurso.id)}
                          style={{
                            padding: `${SPACING[2]} ${SPACING[3]}`,
                            background: COLORS.error,
                            color: COLORS.surface,
                            border: "none",
                            borderRadius: BORDER_RADIUS.sm,
                            cursor: "pointer",
                            fontSize: FONT_SIZES.sm,
                          }}
                        >
                          ❌ Rechazar
                        </button>
                      </>
                    )}

                    <button
                      onClick={() => handleDeleteRecurso(recurso.id)}
                      style={{
                        padding: `${SPACING[2]} ${SPACING[3]}`,
                        background: COLORS.error,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                        cursor: "pointer",
                        fontSize: FONT_SIZES.sm,
                      }}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {vistaActual === "multimedia" && (
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            overflow: "hidden",
          }}
        >
          <div style={{ padding: SPACING[6], borderBottom: `1px solid ${COLORS.border}` }}>
            <h2
              style={{
                color: COLORS.text,
                fontSize: FONT_SIZES.xl,
                fontWeight: FONT_WEIGHTS.semibold,
                marginBottom: SPACING[2],
              }}
            >
              🎥 Archivos Multimedia ({multimediaFiltrada.length})
            </h2>
            <p style={{ color: COLORS.textSecondary }}>
              Gestiona todos los archivos multimedia del sistema
            </p>
          </div>

          <div style={{ maxHeight: "600px", overflow: "auto" }}>
            {multimediaFiltrada.length === 0 ? (
              <div
                style={{
                  padding: SPACING[8],
                  textAlign: "center",
                  color: COLORS.textSecondary,
                }}
              >
                <Mascota width={60} height={60} />
                <div style={{ marginTop: SPACING[4] }}>
                  No hay archivos multimedia que coincidan con los filtros
                </div>
              </div>
            ) : (
              multimediaFiltrada.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: SPACING[4],
                    borderBottom: `1px solid ${COLORS.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: SPACING[3], marginBottom: SPACING[2] }}>
                      <span style={{ fontSize: "24px" }}>{getTipoIcon(item.tipo)}</span>
                      <div>
                        <div style={{ fontWeight: FONT_WEIGHTS.semibold, color: COLORS.text }}>
                          {item.titulo || item.filename}
                        </div>
                        <div style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                          {item.descripcion || "Sin descripción"}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: SPACING[4], fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                      <span>Tamaño: {(item.size / 1024 / 1024).toFixed(2)} MB</span>
                      <span>Tipo: {item.mimetype || item.tipo}</span>
                      <span>Subido: {item.uploaded_at ? new Date(item.uploaded_at).toLocaleDateString() : "N/A"}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: SPACING[3] }}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: `${SPACING[2]} ${SPACING[3]}`,
                        background: COLORS.primary,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                        cursor: "pointer",
                        fontSize: FONT_SIZES.sm,
                        textDecoration: "none",
                      }}
                    >
                      👁️ Ver
                    </a>
                    <button
                      onClick={() => handleDeleteMultimedia(item.id)}
                      style={{
                        padding: `${SPACING[2]} ${SPACING[3]}`,
                        background: COLORS.error,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                        cursor: "pointer",
                        fontSize: FONT_SIZES.sm,
                      }}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {vistaActual === "estadisticas" && (
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            padding: SPACING[6],
          }}
        >
          <h2
            style={{
              color: COLORS.text,
              fontSize: FONT_SIZES.xl,
              fontWeight: FONT_WEIGHTS.semibold,
              marginBottom: SPACING[4],
            }}
          >
            📊 Estadísticas de Recursos
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: SPACING[6] }}>
            <div
              style={{
                background: COLORS.background,
                padding: SPACING[4],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <h3 style={{ color: COLORS.text, marginBottom: SPACING[3] }}>📈 Resumen General</h3>
              <div style={{ display: "grid", gap: SPACING[2] }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Total Recursos:</span>
                  <span style={{ fontWeight: FONT_WEIGHTS.semibold }}>{stats.totalRecursos}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Total Multimedia:</span>
                  <span style={{ fontWeight: FONT_WEIGHTS.semibold }}>{stats.totalMultimedia}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Total Archivos:</span>
                  <span style={{ fontWeight: FONT_WEIGHTS.semibold }}>{stats.totalRecursos + stats.totalMultimedia}</span>
                </div>
              </div>
            </div>

            <div
              style={{
                background: COLORS.background,
                padding: SPACING[4],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <h3 style={{ color: COLORS.text, marginBottom: SPACING[3] }}>📊 Por Tipo</h3>
              <div style={{ display: "grid", gap: SPACING[2] }}>
                {Object.entries(stats.recursosPorTipo).map(([tipo, cantidad]) => (
                  <div key={tipo} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span>{getTipoIcon(tipo)} {tipo}:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.semibold }}>{cantidad}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                background: COLORS.background,
                padding: SPACING[4],
                borderRadius: BORDER_RADIUS.md,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <h3 style={{ color: COLORS.text, marginBottom: SPACING[3] }}>🎓 Por Curso</h3>
              <div style={{ display: "grid", gap: SPACING[2] }}>
                {Object.entries(stats.recursosPorCurso).slice(0, 5).map(([curso, cantidad]) => (
                  <div key={curso} style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: FONT_SIZES.sm }}>{curso}:</span>
                    <span style={{ fontWeight: FONT_WEIGHTS.semibold }}>{cantidad}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRecursosPanel; 