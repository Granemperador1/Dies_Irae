import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  COLORS,
  FONTS,
  SHADOWS,
  BORDER_RADIUS,
} from "../theme/branding/branding";
import Mascota from "../theme/branding/Mascota";
import api from "../utils/axiosConfig";
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, LineChart, Line
} from 'recharts';

const COLORS_RECHARTS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CFE', '#FF6699'];

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalEnrollments: 0,
    recentActivity: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [extraStats, setExtraStats] = useState(null);
  const [inscripcionesPagadas, setInscripcionesPagadas] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    fetchExtraStats();
    const fetchPagadas = async () => {
      try {
        const response = await api.get("/inscripciones/pagadas");
        setInscripcionesPagadas(Array.isArray(response.data.data) ? response.data.data : []);
      } catch (e) {
        setInscripcionesPagadas([]);
      }
    };
    fetchPagadas();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/admin/dashboard");
      const data = response.data.data;

      setStats({
        totalUsers: data.stats.total_usuarios,
        totalCourses: data.stats.total_cursos,
        totalEnrollments: data.stats.total_inscripciones,
        recentActivity: Object.values(data.recent_activity).map((activity) => ({
          id: activity.data?.id || Math.random(),
          type: activity.type,
          message: activity.message,
          time: activity.time,
        })),
        popularCourse: data.popular_courses && data.popular_courses.length > 0 ? data.popular_courses[0] : null,
        popularCourses: data.popular_courses || [],
      });
    } catch (error) {
      setError(
        error?.response?.status === 401
          ? "No tienes sesión activa o tu sesión expiró. Por favor, vuelve a iniciar sesión."
          : "Error al cargar el dashboard. Intenta de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchExtraStats = async () => {
    try {
      // Llama a un endpoint de analytics si existe, si no, usa los datos de stats
      const response = await api.get('/analytics/dashboard');
      setExtraStats(response.data);
    } catch (e) {
      setExtraStats(null); // Si falla, ignora
    }
  };

  const StatCard = ({ title, value, icon, color, onClick }) => (
    <div
      onClick={onClick}
      style={{
        background: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        padding: "32px",
        boxShadow: SHADOWS.md,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.2s",
        border: `1px solid ${COLORS.border}`,
        minHeight: "140px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.target.style.transform = "translateY(-3px)";
          e.target.style.boxShadow = SHADOWS.lg;
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = SHADOWS.md;
        }
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              color: COLORS.textSecondary,
              fontSize: "1rem",
              fontWeight: "500",
              marginBottom: "12px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              color: COLORS.text,
              fontSize: "2.2rem",
              fontWeight: "700",
            }}
          >
            {value}
          </div>
        </div>
        <div
          style={{
            width: "56px",
            height: "56px",
            background: color,
            borderRadius: BORDER_RADIUS.md,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.8rem",
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "16px 0",
        borderBottom: `1px solid ${COLORS.border}`,
        transition: "background-color 0.2s",
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = `${COLORS.background}20`;
        e.target.style.borderRadius = BORDER_RADIUS.md;
        e.target.style.padding = "16px 12px";
        e.target.style.margin = "0 -12px";
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = "transparent";
        e.target.style.borderRadius = "0";
        e.target.style.padding = "16px 0";
        e.target.style.margin = "0";
      }}
    >
      <div
        style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background:
            activity.type === "user"
              ? COLORS.primary
              : activity.type === "course"
                ? COLORS.accent
                : COLORS.success,
        }}
      />
      <div style={{ flex: 1 }}>
        <div
          style={{
            color: COLORS.text,
            fontSize: "1rem",
            fontWeight: "500",
            lineHeight: "1.4",
          }}
        >
          {activity.message}
        </div>
        <div
          style={{
            color: COLORS.textSecondary,
            fontSize: "0.9rem",
            marginTop: "4px",
          }}
        >
          {activity.time}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          fontFamily: FONTS.main,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Mascota width={80} height={80} />
          <div style={{ marginTop: "20px", color: COLORS.textSecondary }}>
            Cargando dashboard...
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          fontFamily: FONTS.main,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <Mascota width={80} height={80} />
          <div
            style={{
              marginTop: "20px",
              color: COLORS.error,
              fontWeight: "bold",
            }}
          >
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px 50px",
        background: COLORS.background,
        minHeight: "calc(100vh - 70px)",
        fontFamily: FONTS.main,
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "60px",
            padding: "0 20px",
          }}
        >
          <div>
            <h1
              style={{
                color: COLORS.text,
                fontSize: "2.5rem",
                fontWeight: "700",
                marginBottom: "12px",
                fontFamily: FONTS.heading,
                letterSpacing: "-0.5px",
              }}
            >
              Panel de Administración
            </h1>
            <p
              style={{
                color: COLORS.textSecondary,
                fontSize: "1.1rem",
                lineHeight: "1.6",
                maxWidth: "600px",
              }}
            >
              Gestiona usuarios, cursos y monitorea la actividad de la
              plataforma con herramientas avanzadas de administración
            </p>
          </div>
          <Mascota width={80} height={80} />
        </div>

        {/* Tarjeta Curso Estrella */}
        <div style={{
          marginBottom: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 20px',
        }}>
          {stats && stats.totalCourses > 0 && stats.popularCourse ? (
            <div style={{
              background: COLORS.surface,
              borderRadius: BORDER_RADIUS.lg,
              boxShadow: SHADOWS.lg,
              border: `2px solid ${COLORS.accent}`,
              padding: '40px 50px',
              minWidth: 400,
              maxWidth: 600,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
            }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>⭐</div>
              <div style={{ color: COLORS.text, fontWeight: 700, fontSize: '1.4rem', marginBottom: 8 }}>
                Curso Estrella
              </div>
              <div style={{ color: COLORS.textSecondary, fontSize: '1.2rem', fontWeight: 500, lineHeight: '1.4' }}>
                {stats.popularCourse.titulo}
              </div>
              <div style={{ color: COLORS.textSecondary, fontSize: '1rem', marginTop: 8 }}>
                Inscripciones: <b style={{ color: COLORS.accent }}>{stats.popularCourse.inscripciones_count}</b>
              </div>
              <button
                style={{
                  marginTop: 16,
                  background: COLORS.accent,
                  color: COLORS.surface,
                  border: 'none',
                  borderRadius: BORDER_RADIUS.md,
                  padding: '12px 24px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '1rem',
                  boxShadow: SHADOWS.sm,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = SHADOWS.md;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = SHADOWS.sm;
                }}
                onClick={() => navigate(`/cursos/${stats.popularCourse.id}`)}
              >
                Ver curso
              </button>
            </div>
          ) : (
            <div style={{ 
              color: COLORS.textSecondary, 
              fontSize: '1.2rem', 
              fontWeight: 500,
              padding: '40px',
              background: COLORS.surface,
              borderRadius: BORDER_RADIUS.lg,
              boxShadow: SHADOWS.md,
            }}>
              No hay cursos estrella aún.
            </div>
          )}
        </div>

        {/* Gráfica Top 3 Cursos con más inscripciones */}
        {stats && stats.popularCourses && stats.popularCourses.length > 0 ? (
          <div style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
            border: `1px solid ${COLORS.border}`,
            padding: 32,
            marginBottom: 50,
            maxWidth: 700,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            <h4 style={{ 
              color: COLORS.text, 
              fontFamily: FONTS.heading, 
              marginBottom: 20, 
              textAlign: 'center',
              fontSize: '1.3rem',
              fontWeight: '600',
            }}>
              Top 3 Cursos con más inscripciones
            </h4>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={stats.popularCourses.slice(0, 3).map(c => ({
                  nombre: c.titulo.length > 20 ? c.titulo.slice(0, 20) + '…' : c.titulo,
                  inscripciones: c.inscripciones_count
                }))}
                layout="vertical"
                margin={{ left: 40, right: 40, top: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" allowDecimals={false} />
                <YAxis dataKey="nombre" type="category" width={180} />
                <RechartsTooltip />
                <Legend />
                <Bar dataKey="inscripciones" fill="#FF8042" barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div style={{ 
            color: COLORS.textSecondary, 
            fontSize: '1.2rem', 
            fontWeight: 500, 
            textAlign: 'center', 
            marginBottom: 50,
            padding: '40px',
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            boxShadow: SHADOWS.md,
          }}>
            No hay cursos suficientes para mostrar el ranking.
          </div>
        )}

        {/* NOVEDOSO: GRÁFICAS Y VISUALIZACIONES */}
        {extraStats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '40px',
            marginBottom: '60px',
            alignItems: 'stretch',
            padding: '0 20px',
          }}>
            {/* Usuarios por rol */}
            <div style={{ 
              background: COLORS.surface, 
              borderRadius: BORDER_RADIUS.lg, 
              padding: 32, 
              boxShadow: SHADOWS.md, 
              border: `1px solid ${COLORS.border}`,
              minHeight: '320px',
            }}>
              <h4 style={{ 
                color: COLORS.text, 
                fontFamily: FONTS.heading, 
                marginBottom: 20,
                fontSize: '1.2rem',
                fontWeight: '600',
              }}>Usuarios por Rol</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={Object.entries(extraStats.usuarios.por_rol).map(([rol, value]) => ({ name: rol, value }))}
                    dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {Object.entries(extraStats.usuarios.por_rol).map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={COLORS_RECHARTS[idx % COLORS_RECHARTS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Cursos activos vs inactivos */}
            <div style={{ 
              background: COLORS.surface, 
              borderRadius: BORDER_RADIUS.lg, 
              padding: 32, 
              boxShadow: SHADOWS.md, 
              border: `1px solid ${COLORS.border}`,
              minHeight: '320px',
            }}>
              <h4 style={{ 
                color: COLORS.text, 
                fontFamily: FONTS.heading, 
                marginBottom: 20,
                fontSize: '1.2rem',
                fontWeight: '600',
              }}>Cursos activos/inactivos</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={[
                    { name: 'Activos', value: extraStats.cursos.activos },
                    { name: 'Otros', value: extraStats.cursos.total - extraStats.cursos.activos }
                  ]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    <Cell fill="#00C49F" />
                    <Cell fill="#FFBB28" />
                  </Pie>
                  <RechartsTooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Inscripciones este mes vs total */}
            <div style={{ 
              background: COLORS.surface, 
              borderRadius: BORDER_RADIUS.lg, 
              padding: 32, 
              boxShadow: SHADOWS.md, 
              border: `1px solid ${COLORS.border}`,
              minHeight: '320px',
            }}>
              <h4 style={{ 
                color: COLORS.text, 
                fontFamily: FONTS.heading, 
                marginBottom: 20,
                fontSize: '1.2rem',
                fontWeight: '600',
              }}>Inscripciones</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={[
                  { name: 'Total', value: extraStats.inscripciones.total },
                  { name: 'Este mes', value: extraStats.inscripciones.este_mes },
                  { name: 'Completadas', value: extraStats.inscripciones.completadas }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#0088FE" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Tareas y entregas */}
            <div style={{ 
              background: COLORS.surface, 
              borderRadius: BORDER_RADIUS.lg, 
              padding: 32, 
              boxShadow: SHADOWS.md, 
              border: `1px solid ${COLORS.border}`,
              minHeight: '320px',
            }}>
              <h4 style={{ 
                color: COLORS.text, 
                fontFamily: FONTS.heading, 
                marginBottom: 20,
                fontSize: '1.2rem',
                fontWeight: '600',
              }}>Tareas y Entregas</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={[
                  { name: 'Tareas', value: extraStats.tareas.total },
                  { name: 'Entregadas', value: extraStats.tareas.entregadas }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#A28CFE" />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ 
                marginTop: 16, 
                color: COLORS.textSecondary, 
                fontSize: '1rem',
                textAlign: 'center',
                fontWeight: '500',
              }}>
                Promedio calificación: <b style={{ color: COLORS.accent }}>{extraStats.tareas.promedio_calificacion ?? 'N/A'}</b>
              </div>
            </div>
            {/* Métricas de rendimiento */}
            <div style={{
              background: COLORS.surface,
              borderRadius: BORDER_RADIUS.lg,
              padding: 32,
              boxShadow: SHADOWS.md,
              border: `1px solid ${COLORS.border}`,
              gridColumn: 'span 2',
              minWidth: 0,
            }}>
              <h4 style={{ 
                color: COLORS.text, 
                fontFamily: FONTS.heading, 
                marginBottom: 20,
                fontSize: '1.2rem',
                fontWeight: '600',
              }}>
                Rendimiento del sistema
              </h4>
              <ul style={{ 
                color: COLORS.text, 
                fontSize: '1.1rem', 
                paddingLeft: 24, 
                marginBottom: 16,
                lineHeight: '1.8',
              }}>
                <li>Tiempo de respuesta promedio: <b style={{ color: COLORS.primary }}>{extraStats.rendimiento.tiempo_respuesta_promedio} ms</b></li>
                <li>Usuarios concurrentes: <b style={{ color: COLORS.accent }}>{extraStats.rendimiento.usuarios_concurrentes}</b></li>
                <li>Errores últimas 24h: <b style={{ color: COLORS.error }}>{extraStats.rendimiento.errores_ultimas_24h}</b></li>
                <li>Uptime backend: <b style={{ color: COLORS.success }}>{extraStats.rendimiento.uptime ?? '2 días 4h 12m'}</b></li>
                <li>Uso de memoria: <b style={{ color: COLORS.warning }}>{extraStats.rendimiento.memoria ?? '512 MB'}</b></li>
                <li>Último reinicio: <b style={{ color: COLORS.textSecondary }}>{extraStats.rendimiento.ultimo_reinicio ?? '2024-07-21 01:00'}</b></li>
              </ul>
            </div>
          </div>
        )}

        {/* NUEVO: Tabla de inscripciones pagadas */}
        <div style={{ 
          marginTop: 60, 
          background: COLORS.surface, 
          borderRadius: BORDER_RADIUS.lg, 
          boxShadow: SHADOWS.md, 
          padding: 32,
          marginBottom: 50,
        }}>
          <h2 style={{ 
            color: COLORS.text, 
            fontSize: '1.4rem', 
            fontWeight: 600, 
            marginBottom: 24,
            fontFamily: FONTS.heading,
          }}>Inscripciones Pagadas</h2>
          <table style={{ 
            width: "100%", 
            borderCollapse: "collapse",
            fontSize: '1rem',
          }}>
            <thead>
              <tr style={{ 
                background: COLORS.background,
                borderBottom: `2px solid ${COLORS.border}`,
              }}>
                <th style={{ 
                  padding: "16px 20px", 
                  textAlign: "left",
                  fontWeight: '600',
                  color: COLORS.text,
                  fontSize: '1rem',
                }}>Alumno</th>
                <th style={{ 
                  padding: "16px 20px", 
                  textAlign: "left",
                  fontWeight: '600',
                  color: COLORS.text,
                  fontSize: '1rem',
                }}>Curso</th>
                <th style={{ 
                  padding: "16px 20px", 
                  textAlign: "left",
                  fontWeight: '600',
                  color: COLORS.text,
                  fontSize: '1rem',
                }}>Fecha de inscripción</th>
              </tr>
            </thead>
            <tbody>
              {inscripcionesPagadas.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ 
                    textAlign: "center", 
                    color: COLORS.textSecondary, 
                    padding: 40,
                    fontSize: '1.1rem',
                    fontStyle: 'italic',
                  }}>
                    No hay inscripciones pagadas
                  </td>
                </tr>
              ) : (
                inscripcionesPagadas.map((i) => (
                  <tr key={i.id} style={{ 
                    borderBottom: `1px solid ${COLORS.border}`,
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.target.parentElement.style.backgroundColor = `${COLORS.background}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.parentElement.style.backgroundColor = 'transparent';
                  }}
                  >
                    <td style={{ padding: "16px 20px" }}>{i.alumno?.name || "-"}</td>
                    <td style={{ padding: "16px 20px" }}>{i.curso?.titulo || "-"}</td>
                    <td style={{ padding: "16px 20px" }}>{i.fecha_inscripcion ? new Date(i.fecha_inscripcion).toLocaleDateString() : "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Stats Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            marginBottom: "60px",
            padding: "0 20px",
          }}
        >
          <StatCard
            title="Total Usuarios"
            value={stats.totalUsers}
            icon="👥"
            color={COLORS.primary}
            onClick={() => navigate("/admin/usuarios")}
          />
          <StatCard
            title="Total Cursos"
            value={stats.totalCourses}
            icon="📚"
            color={COLORS.accent}
            onClick={() => navigate("/admin/cursos")}
          />
          <StatCard
            title="Total Inscripciones"
            value={stats.totalEnrollments}
            icon="🎓"
            color={COLORS.success}
            onClick={() => navigate("/admin/inscripciones")}
          />
        </div>

        {/* Quick Actions */}
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            padding: "32px",
            boxShadow: SHADOWS.md,
            marginBottom: "60px",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <h3
            style={{
              color: COLORS.text,
              fontSize: "1.4rem",
              fontWeight: "600",
              marginBottom: "28px",
              fontFamily: FONTS.heading,
            }}
          >
            Acciones Rápidas
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            <button
              onClick={() => navigate("/admin/usuarios")}
              style={{
                padding: "16px 24px",
                background: COLORS.primary,
                color: COLORS.surface,
                border: "none",
                borderRadius: BORDER_RADIUS.md,
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s",
                fontSize: "1rem",
                boxShadow: SHADOWS.sm,
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = SHADOWS.lg;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = SHADOWS.sm;
              }}
            >
              👥 Gestionar Usuarios
            </button>
            <button
              onClick={() => navigate("/admin/cursos")}
              style={{
                padding: "16px 24px",
                background: COLORS.accent,
                color: COLORS.surface,
                border: "none",
                borderRadius: BORDER_RADIUS.md,
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s",
                fontSize: "1rem",
                boxShadow: SHADOWS.sm,
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = SHADOWS.lg;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = SHADOWS.sm;
              }}
            >
              📚 Gestionar Cursos
            </button>
            <button
              onClick={() => navigate("/admin/inscripciones")}
              style={{
                padding: "16px 24px",
                background: COLORS.success,
                color: COLORS.surface,
                border: "none",
                borderRadius: BORDER_RADIUS.md,
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.2s",
                fontSize: "1rem",
                boxShadow: SHADOWS.sm,
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = SHADOWS.lg;
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = SHADOWS.sm;
              }}
            >
              🎓 Ver Inscripciones
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          style={{
            background: COLORS.surface,
            borderRadius: BORDER_RADIUS.lg,
            padding: "32px",
            boxShadow: SHADOWS.md,
            border: `1px solid ${COLORS.border}`,
            marginBottom: "40px",
          }}
        >
          <h3
            style={{
              color: COLORS.text,
              fontSize: "1.4rem",
              fontWeight: "600",
              marginBottom: "28px",
              fontFamily: FONTS.heading,
            }}
          >
            Actividad Reciente
          </h3>
          <div>
            {stats.recentActivity.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
