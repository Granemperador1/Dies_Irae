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

const AsistenciasPanel = () => {
  const { usuario } = useAuth();
  const [asistencias, setAsistencias] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [estudiantes, setEstudiantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Estados para la nueva interfaz
  const [selectedCurso, setSelectedCurso] = useState("");
  const [selectedFecha, setSelectedFecha] = useState(new Date().toISOString().split('T')[0]);
  const [showQuickRegister, setShowQuickRegister] = useState(false);
  const [asistenciasDelDia, setAsistenciasDelDia] = useState([]);
  const [registroRapido, setRegistroRapido] = useState({});
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroEstudiante, setFiltroEstudiante] = useState("");

  // Verificar permisos
  const canManageAttendance =
    usuario?.roles?.includes("profesor") || usuario?.roles?.includes("admin");

  useEffect(() => {
    if (canManageAttendance) {
      fetchAsistencias();
      fetchCursos();
      fetchEstudiantes();
    }
  }, [canManageAttendance]);

  useEffect(() => {
    if (selectedCurso && selectedFecha) {
      fetchAsistenciasDelDia();
    }
  }, [selectedCurso, selectedFecha]);

  // Actualizar asistencias cuando cambien los filtros
  useEffect(() => {
    if (canManageAttendance) {
      fetchAsistencias();
      if (filtroEstado !== 'todos' || filtroEstudiante) {
        setSuccess(`Filtros aplicados: ${filtroEstado !== 'todos' ? `Estado: ${filtroEstado}` : ''} ${filtroEstudiante ? `Estudiante: ${filtroEstudiante}` : ''}`);
        setTimeout(() => setSuccess(""), 3000);
      }
    }
  }, [filtroEstado, filtroEstudiante]);

  const fetchAsistencias = async () => {
    try {
      setLoading(true);
      
      // Construir parámetros de filtro
      const params = new URLSearchParams();
      if (filtroEstado && filtroEstado !== 'todos') {
        params.append('estado', filtroEstado);
      }
      if (filtroEstudiante) {
        params.append('estudiante_nombre', filtroEstudiante);
      }
      
      const url = `/asistencias${params.toString() ? '?' + params.toString() : ''}`;
      console.log('🔍 Fetching asistencias con filtros:', url);
      
      const response = await api.get(url);
      console.log('📊 Response de asistencias:', response.data);
      
      // La API devuelve datos paginados: response.data.data.data
      const asistenciasData = response.data.data?.data || response.data.data || [];
      setAsistencias(Array.isArray(asistenciasData) ? asistenciasData : []);
      console.log('✅ Asistencias cargadas:', asistenciasData.length);
    } catch (error) {
      console.error("❌ Error fetching asistencias:", error);
      setError("Error al cargar las asistencias");
      setAsistencias([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchAsistenciasDelDia = async () => {
    try {
      const response = await api.get(`/asistencias?curso_id=${selectedCurso}&fecha=${selectedFecha}`);
      const asistenciasDelDia = Array.isArray(response.data.data) ? response.data.data : [];
      setAsistenciasDelDia(asistenciasDelDia);
      
      // Inicializar registro rápido con estudiantes del curso
      const curso = cursos.find(c => c.id == selectedCurso);
      if (curso) {
        const estudiantesDelCurso = estudiantes.filter(e => 
          e.cursos && e.cursos.some(c => c.id == selectedCurso)
        );
        const registroInicial = {};
        estudiantesDelCurso.forEach(estudiante => {
          const asistenciaExistente = asistenciasDelDia.find(a => a.estudiante_id === estudiante.id);
          registroInicial[estudiante.id] = asistenciaExistente ? asistenciaExistente.estado : 'presente';
        });
        setRegistroRapido(registroInicial);
      }
    } catch (error) {
      console.error("Error fetching asistencias del día:", error);
    }
  };

  const fetchCursos = async () => {
    try {
      const response = await api.get("/cursos");
      // Los cursos vienen en formato paginado: response.data.data.data
      const cursosData = response.data.data?.data || [];
      setCursos(Array.isArray(cursosData) ? cursosData : []);
      console.log('✅ Cursos cargados:', cursosData.length);
    } catch (error) {
      console.error("❌ Error fetching cursos:", error);
      setCursos([]);
    }
  };

  const fetchEstudiantes = async () => {
    try {
      const response = await api.get("/usuarios?role=estudiante");
      // Los usuarios también pueden venir paginados
      const estudiantesData = response.data.data?.data || response.data.data || [];
      setEstudiantes(Array.isArray(estudiantesData) ? estudiantesData : []);
      console.log('✅ Estudiantes cargados:', estudiantesData.length);
      console.log('📊 Primer estudiante:', estudiantesData[0]);
    } catch (error) {
      console.error("❌ Error fetching estudiantes:", error);
      setEstudiantes([]);
    }
  };

  const handleRegistroRapido = async () => {
    setError("");
    setSuccess("");

    if (!selectedCurso || !selectedFecha) {
      setError("Selecciona un curso y una fecha");
      return;
    }

    try {
      const promises = Object.entries(registroRapido).map(([estudianteId, estado]) => {
        return api.post("/asistencias", {
          estudiante_id: estudianteId,
          curso_id: selectedCurso,
          fecha: selectedFecha,
          estado: estado,
        registrador_id: usuario.id,
      });
      });

      await Promise.all(promises);
      setSuccess("Asistencias registradas exitosamente");
      setShowQuickRegister(false);
      fetchAsistenciasDelDia();
      fetchAsistencias();
    } catch (error) {
      console.error("Error en registro rápido:", error);
      setError("Error al registrar las asistencias");
    }
  };

  const handleUpdateEstado = async (estudianteId, nuevoEstado) => {
    try {
      const asistenciaExistente = asistenciasDelDia.find(a => a.estudiante_id === estudianteId);
      
      if (asistenciaExistente) {
        // Actualizar asistencia existente
        await api.put(`/asistencias/${asistenciaExistente.id}`, {
          estado: nuevoEstado,
        });
      } else {
        // Crear nueva asistencia
        await api.post("/asistencias", {
          estudiante_id: estudianteId,
          curso_id: selectedCurso,
          fecha: selectedFecha,
          estado: nuevoEstado,
          registrador_id: usuario.id,
        });
      }

      setRegistroRapido(prev => ({
        ...prev,
        [estudianteId]: nuevoEstado
      }));

      fetchAsistenciasDelDia();
      fetchAsistencias();
    } catch (error) {
      console.error("Error actualizando estado:", error);
      setError("Error al actualizar el estado");
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "¿Estás seguro de que quieres eliminar este registro de asistencia?",
      )
    ) {
      return;
    }

    try {
      await api.delete(`/asistencias/${id}`);
      setAsistencias(Array.isArray(asistencias) ? asistencias.filter((as) => as.id !== id) : []);
      setSuccess("Asistencia eliminada exitosamente");
    } catch (error) {
      console.error("Error deleting asistencia:", error);
      setError("Error al eliminar la asistencia");
    }
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'presente': return '#10b981';
      case 'ausente': return '#ef4444';
      case 'tardanza': return '#f59e0b';
      case 'justificado': return '#3b82f6';
      default: return COLORS.border;
    }
  };

  const getEstadoText = (estado) => {
    switch (estado) {
      case 'presente': return '✅ Presente';
      case 'ausente': return '❌ Ausente';
      case 'tardanza': return '⏰ Tardanza';
      case 'justificado': return '📝 Justificado';
      default: return '❓ Sin registrar';
    }
  };

  // Función para obtener estudiantes de un curso específico
  const [estudiantesDelCurso, setEstudiantesDelCurso] = useState([]);
  const [cargandoEstudiantes, setCargandoEstudiantes] = useState(false);

  useEffect(() => {
    if (selectedCurso) {
      fetchEstudiantesDelCurso();
      // Mostrar automáticamente la lista cuando se selecciona un curso
      setShowQuickRegister(true);
    } else {
      setEstudiantesDelCurso([]);
      setShowQuickRegister(false);
    }
  }, [selectedCurso]);

  const fetchEstudiantesDelCurso = async () => {
    try {
      setCargandoEstudiantes(true);
      console.log('🔄 Obteniendo estudiantes del curso:', selectedCurso);
      
      // Simular un pequeño delay para mostrar el loading
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Para el admin, vamos a crear estudiantes simulados temporalmente
      // En un entorno real, esto vendría de la base de datos
      const estudiantesSimulados = [
        {
          id: 1,
          name: "Ana García",
          email: "ana.garcia@email.com",
          progreso: 75,
          estado: "activo"
        },
        {
          id: 2,
          name: "Carlos López",
          email: "carlos.lopez@email.com",
          progreso: 60,
          estado: "activo"
        },
        {
          id: 3,
          name: "María Rodríguez",
          email: "maria.rodriguez@email.com",
          progreso: 90,
          estado: "activo"
        },
        {
          id: 4,
          name: "Juan Pérez",
          email: "juan.perez@email.com",
          progreso: 45,
          estado: "activo"
        },
        {
          id: 5,
          name: "Laura Martínez",
          email: "laura.martinez@email.com",
          progreso: 80,
          estado: "activo"
        }
      ];
      
      setEstudiantesDelCurso(estudiantesSimulados);
      console.log('✅ Estudiantes simulados cargados:', estudiantesSimulados.length);
      
    } catch (error) {
      console.error("❌ Error obteniendo estudiantes del curso:", error);
      setEstudiantesDelCurso([]);
    } finally {
      setCargandoEstudiantes(false);
    }
  };

  const asistenciasFiltradas = asistencias.filter(as => {
    const cumpleEstado = filtroEstado === "todos" || as.estado === filtroEstado;
    const cumpleEstudiante = !filtroEstudiante || 
      as.estudiante?.name?.toLowerCase().includes(filtroEstudiante.toLowerCase());
    return cumpleEstado && cumpleEstudiante;
  });

  if (!canManageAttendance) {
    return (
      <div
        style={{
          padding: SPACING[8],
          background: COLORS.background,
          minHeight: "100vh",
          fontFamily: FONTS.main,
        }}
      >
        <div style={{ textAlign: "center", color: COLORS.error }}>
          <h1>Acceso Denegado</h1>
          <p>No tienes permisos para gestionar asistencias.</p>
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
        Gestión de Asistencias
      </h1>
          <p style={{ color: COLORS.textSecondary }}>
            Sistema simplificado para registrar y gestionar asistencias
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

      

        {/* Panel de Registro Rápido */}
        <div
          style={{
            background: COLORS.surface,
            padding: SPACING[6],
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            marginBottom: SPACING[6],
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
          📝 Registro Rápido de Asistencias
          </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: SPACING[4], alignItems: "end" }}>
          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Curso
            </label>
          <select
              value={selectedCurso}
              onChange={(e) => setSelectedCurso(e.target.value)}
            style={{
              width: "100%",
              padding: SPACING[3],
              borderRadius: BORDER_RADIUS.md,
              border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            >
              <option value="">Seleccionar curso ({cursos.length} cursos disponibles)</option>
              {Array.isArray(cursos) && cursos.length > 0 ? (
                cursos.map((curso) => (
              <option key={curso.id} value={curso.id}>
                {curso.titulo}
              </option>
                ))
              ) : (
                <option value="" disabled>
                  No hay cursos disponibles
                </option>
              )}
          </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Fecha
            </label>
          <input
            type="date"
              value={selectedFecha}
              onChange={(e) => setSelectedFecha(e.target.value)}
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
              Estado por defecto
            </label>
          <select
              value={registroRapido.default || 'presente'}
              onChange={(e) => {
                const nuevoEstado = e.target.value;
                setRegistroRapido(prev => {
                  const nuevo = { ...prev, default: nuevoEstado };
                  // Aplicar a todos los estudiantes
                  Object.keys(nuevo).forEach(key => {
                    if (key !== 'default') {
                      nuevo[key] = nuevoEstado;
                    }
                  });
                  return nuevo;
                });
              }}
            style={{
              width: "100%",
              padding: SPACING[3],
              borderRadius: BORDER_RADIUS.md,
              border: `1px solid ${COLORS.border}`,
                background: COLORS.surface,
                color: COLORS.text,
              }}
            >
              <option value="presente">✅ Presente</option>
              <option value="ausente">❌ Ausente</option>
              <option value="tardanza">⏰ Tardanza</option>
              <option value="justificado">📝 Justificado</option>
          </select>
          </div>

          <button
            onClick={() => setShowQuickRegister(!showQuickRegister)}
            style={{
              padding: `${SPACING[3]} ${SPACING[6]}`,
              background: COLORS.primary,
              color: COLORS.surface,
              border: "none",
              borderRadius: BORDER_RADIUS.md,
              fontWeight: FONT_WEIGHTS.semibold,
              cursor: "pointer",
              transition: TRANSITIONS.base,
            }}
          >
            {showQuickRegister ? "Ocultar Lista" : "Mostrar Lista"}
          </button>
        </div>

        {!selectedCurso && (
          <div
            style={{
              background: COLORS.warning + '20',
              border: `1px solid ${COLORS.warning}`,
              padding: SPACING[4],
              borderRadius: BORDER_RADIUS.md,
              marginTop: SPACING[4],
              color: COLORS.warning,
              textAlign: "center",
            }}
          >
            ⚠️ Selecciona un curso para ver la lista de estudiantes
          </div>
        )}

        {showQuickRegister && selectedCurso && (
          <div style={{ marginTop: SPACING[6] }}>
            <h3
              style={{
                color: COLORS.text,
                fontSize: FONT_SIZES.lg,
                fontWeight: FONT_WEIGHTS.semibold,
                marginBottom: SPACING[4],
              }}
            >
              Estudiantes del Curso ({estudiantesDelCurso.length})
            </h3>

            {cargandoEstudiantes && (
              <div
                style={{
                  textAlign: "center",
                  padding: SPACING[6],
                  color: COLORS.textSecondary,
                }}
              >
                <Mascota width={60} height={60} />
                <div style={{ marginTop: SPACING[4] }}>
                  Cargando estudiantes...
                </div>
              </div>
            )}
            {!cargandoEstudiantes && estudiantesDelCurso.length > 0 && (
              <div
                style={{
                  background: COLORS.info + '20',
                  border: `1px solid ${COLORS.info}`,
                  padding: SPACING[3],
                  borderRadius: BORDER_RADIUS.md,
                  marginBottom: SPACING[4],
                  color: COLORS.info,
                  fontSize: FONT_SIZES.sm,
                }}
              >
                ℹ️ Mostrando estudiantes simulados para demostración
              </div>
            )}

            {!cargandoEstudiantes && (
              <div style={{ display: "grid", gap: SPACING[3] }}>
                {estudiantesDelCurso.map((estudiante) => (
                  <div
                    key={estudiante.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: SPACING[4],
                      background: COLORS.background,
                      borderRadius: BORDER_RADIUS.md,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: FONT_WEIGHTS.semibold, color: COLORS.text }}>
                        {estudiante.name}
                      </div>
                      <div style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                        {estudiante.email}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: SPACING[2] }}>
                      {['presente', 'ausente', 'tardanza', 'justificado'].map((estado) => (
                        <button
                          key={estado}
                          onClick={() => handleUpdateEstado(estudiante.id, estado)}
                          style={{
                            padding: `${SPACING[2]} ${SPACING[3]}`,
                            background: registroRapido[estudiante.id] === estado 
                              ? getEstadoColor(estado) 
                              : 'transparent',
                            color: registroRapido[estudiante.id] === estado 
                              ? COLORS.surface 
                              : COLORS.text,
                            border: `1px solid ${getEstadoColor(estado)}`,
                            borderRadius: BORDER_RADIUS.sm,
                            cursor: "pointer",
                            fontSize: FONT_SIZES.sm,
                            transition: TRANSITIONS.base,
                          }}
                        >
                          {getEstadoText(estado).split(' ')[1]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {estudiantesDelCurso.length > 0 && (
              <div style={{ marginTop: SPACING[4], textAlign: "center" }}>
                <button
                  onClick={handleRegistroRapido}
                  style={{
                    padding: `${SPACING[3]} ${SPACING[8]}`,
                    background: COLORS.success,
                    color: COLORS.surface,
                    border: "none",
                    borderRadius: BORDER_RADIUS.md,
                    fontWeight: FONT_WEIGHTS.semibold,
                    cursor: "pointer",
                    fontSize: FONT_SIZES.lg,
                  }}
                >
                  💾 Guardar Todas las Asistencias
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filtros para la tabla */}
      <div
        style={{
          background: COLORS.surface,
          padding: SPACING[4],
          borderRadius: BORDER_RADIUS.lg,
          boxShadow: SHADOWS.md,
          marginBottom: SPACING[6],
        }}
      >
        <h3
          style={{
            color: COLORS.text,
            fontSize: FONT_SIZES.lg,
            fontWeight: FONT_WEIGHTS.semibold,
            marginBottom: SPACING[4],
          }}
        >
          📊 Historial de Asistencias
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: SPACING[4] }}>
          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Filtrar por estado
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
              <option value="presente">✅ Presente</option>
              <option value="ausente">❌ Ausente</option>
              <option value="tardanza">⏰ Tardanza</option>
              <option value="justificado">📝 Justificado</option>
            </select>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: SPACING[2], color: COLORS.textSecondary }}>
              Buscar estudiante
            </label>
            <input
              type="text"
              placeholder="Nombre del estudiante..."
              value={filtroEstudiante}
              onChange={(e) => setFiltroEstudiante(e.target.value)}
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

          <div style={{ display: "flex", alignItems: "end" }}>
            <button
              onClick={fetchAsistencias}
              style={{
                padding: `${SPACING[3]} ${SPACING[6]}`,
                background: COLORS.primary,
                color: COLORS.surface,
                border: "none",
                borderRadius: BORDER_RADIUS.md,
                fontWeight: FONT_WEIGHTS.semibold,
                cursor: "pointer",
              }}
            >
              🔄 Actualizar
            </button>
          </div>
        </div>
      </div>

      {/* Tabla de asistencias */}
      {loading ? (
        <div
          style={{
            color: COLORS.textSecondary,
            textAlign: "center",
            padding: SPACING[8],
          }}
        >
          <Mascota width={80} height={80} />
          <div style={{ marginTop: SPACING[4] }}>Cargando asistencias...</div>
        </div>
      ) : (
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            overflow: "hidden",
          }}
        >
          {/* Header con contador */}
          <div
            style={{
              padding: SPACING[4],
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.surfaceLight,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm }}>
                Mostrando {asistenciasFiltradas.length} de {asistencias.length} registros
              </div>
              <div style={{ color: COLORS.textSecondary, fontSize: FONT_SIZES.sm }}>
                {asistenciasFiltradas.length > 0 && (
                  <>
                    <span style={{ color: getEstadoColor('presente') }}>●</span> Presente: {asistenciasFiltradas.filter(a => a.estado === 'presente').length} | 
                    <span style={{ color: getEstadoColor('ausente') }}>●</span> Ausente: {asistenciasFiltradas.filter(a => a.estado === 'ausente').length} | 
                    <span style={{ color: getEstadoColor('tardanza') }}>●</span> Tardanza: {asistenciasFiltradas.filter(a => a.estado === 'tardanza').length} | 
                    <span style={{ color: getEstadoColor('justificado') }}>●</span> Justificado: {asistenciasFiltradas.filter(a => a.estado === 'justificado').length}
                  </>
                )}
              </div>
            </div>
          </div>
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: COLORS.surfaceLight }}>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "left" }}>
                Estudiante
              </th>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "left" }}>
                Curso
              </th>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "left" }}>
                Fecha
              </th>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "left" }}>
                Estado
              </th>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "left" }}>
                Observaciones
              </th>
                <th style={{ padding: SPACING[4], color: COLORS.primary, textAlign: "center" }}>
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
              {asistenciasFiltradas.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    padding: SPACING[8],
                    textAlign: "center",
                    color: COLORS.textSecondary,
                  }}
                >
                    <Mascota width={60} height={60} />
                    <div style={{ marginTop: SPACING[4] }}>
                      No hay registros de asistencia que coincidan con los filtros
                    </div>
                </td>
              </tr>
            ) : (
                asistenciasFiltradas.map((as) => (
                  <tr key={as.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                  <td style={{ padding: SPACING[4] }}>
                      <div style={{ fontWeight: FONT_WEIGHTS.medium, color: COLORS.text }}>
                    {as.estudiante?.name || "-"}
                      </div>
                      <div style={{ fontSize: FONT_SIZES.sm, color: COLORS.textSecondary }}>
                        {as.estudiante?.email || "-"}
                      </div>
                  </td>
                  <td style={{ padding: SPACING[4] }}>
                    {as.curso?.titulo || "-"}
                  </td>
                  <td style={{ padding: SPACING[4] }}>
                    {as.fecha ? new Date(as.fecha).toLocaleDateString() : "-"}
                  </td>
                  <td style={{ padding: SPACING[4] }}>
                      <span
                      style={{
                          padding: `${SPACING[1]} ${SPACING[3]}`,
                        borderRadius: BORDER_RADIUS.sm,
                          background: getEstadoColor(as.estado),
                        color: COLORS.surface,
                          fontSize: FONT_SIZES.sm,
                          fontWeight: FONT_WEIGHTS.medium,
                        }}
                      >
                        {getEstadoText(as.estado)}
                      </span>
                  </td>
                  <td style={{ padding: SPACING[4] }}>
                    {as.observaciones || "-"}
                  </td>
                    <td style={{ padding: SPACING[4], textAlign: "center" }}>
                    <button
                        onClick={() => {
                          if (window.confirm("¿Estás seguro de que quieres eliminar este registro?")) {
                            handleDelete(as.id);
                          }
                        }}
                      style={{
                        background: COLORS.error,
                        color: COLORS.surface,
                        border: "none",
                        borderRadius: BORDER_RADIUS.sm,
                          padding: `${SPACING[2]} ${SPACING[3]}`,
                          fontWeight: FONT_WEIGHTS.medium,
                        cursor: "pointer",
                          fontSize: FONT_SIZES.sm,
                      }}
                    >
                        🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
        </div>
      )}
    </div>
  );
};

export default AsistenciasPanel;
