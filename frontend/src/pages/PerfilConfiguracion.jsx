import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import FileUpload from "../components/FileUpload";
import FileService from "../servicios/FileService";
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

const PerfilConfiguracion = () => {
  const { usuario, token } = useAuth();
  const [profileImage, setProfileImage] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState("");
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    if (usuario?.avatar_url) {
      setProfileImage(usuario.avatar_url);
    }
  }, [usuario]);

  const handleProfileImageUpload = (data) => {
    setProfileImage(data.url);
    setUploadSuccess("Imagen de perfil actualizada exitosamente");
    setUploadError("");
    
    // Limpiar mensaje después de 3 segundos
    setTimeout(() => setUploadSuccess(""), 3000);
  };

  const handleUploadError = (error) => {
    setUploadError(error);
    setUploadSuccess("");
    
    // Limpiar mensaje después de 5 segundos
    setTimeout(() => setUploadError(""), 5000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: SPACING[6],
        fontFamily: FONTS.main,
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          background: COLORS.surface,
          borderRadius: BORDER_RADIUS["2xl"],
          boxShadow: SHADOWS["2xl"],
          padding: SPACING[8],
        }}
      >
        <h1
          style={{
            color: COLORS.primary,
            fontSize: FONT_SIZES["3xl"],
            fontWeight: FONT_WEIGHTS.bold,
            marginBottom: SPACING[6],
            textAlign: "center",
          }}
        >
          Configuración de Perfil
        </h1>

        {/* Sección de imagen de perfil */}
        <div
          style={{
            marginBottom: SPACING[8],
            padding: SPACING[6],
            background: COLORS.surfaceLight,
            borderRadius: BORDER_RADIUS.xl,
            border: `1px solid ${COLORS.border}`,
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
            Foto de Perfil
          </h2>

          {/* Imagen actual */}
          {profileImage && (
            <div
              style={{
                marginBottom: SPACING[4],
                textAlign: "center",
              }}
            >
              <img
                src={profileImage}
                alt="Foto de perfil"
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: `3px solid ${COLORS.primary}`,
                  boxShadow: SHADOWS.md,
                }}
              />
            </div>
          )}

          {/* Componente de subida de archivos */}
          <FileUpload
            type="profile"
            onUploadSuccess={handleProfileImageUpload}
            onUploadError={handleUploadError}
            maxSize={2048} // 2MB
            style={{
              marginBottom: SPACING[4],
            }}
          />

          {/* Mensajes de estado */}
          {uploadSuccess && (
            <div
              style={{
                background: `${COLORS.success}15`,
                border: `1px solid ${COLORS.success}`,
                color: COLORS.success,
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.lg,
                marginBottom: SPACING[4],
                fontSize: FONT_SIZES.sm,
                fontWeight: FONT_WEIGHTS.medium,
              }}
            >
              ✅ {uploadSuccess}
            </div>
          )}

          {uploadError && (
            <div
              style={{
                background: `${COLORS.error}15`,
                border: `1px solid ${COLORS.error}`,
                color: COLORS.error,
                padding: SPACING[3],
                borderRadius: BORDER_RADIUS.lg,
                marginBottom: SPACING[4],
                fontSize: FONT_SIZES.sm,
                fontWeight: FONT_WEIGHTS.medium,
              }}
            >
              ❌ {uploadError}
          </div>
          )}

          <p
            style={{
              color: COLORS.textSecondary,
              fontSize: FONT_SIZES.sm,
              marginTop: SPACING[3],
            }}
          >
            📝 <strong>Tipos permitidos:</strong> JPG, PNG, GIF (máximo 2MB)
            <br />
            💡 <strong>Consejo:</strong> Usa una imagen cuadrada para mejores resultados
          </p>
        </div>

        {/* Información del usuario */}
        <div
          style={{
            padding: SPACING[6],
            background: COLORS.surfaceLight,
            borderRadius: BORDER_RADIUS.xl,
            border: `1px solid ${COLORS.border}`,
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
            Información del Usuario
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: SPACING[4],
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.sm,
                  fontWeight: FONT_WEIGHTS.medium,
                  marginBottom: SPACING[2],
                }}
              >
                Nombre
              </label>
              <div
                style={{
                  padding: SPACING[3],
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  color: COLORS.text,
                  fontWeight: FONT_WEIGHTS.medium,
                }}
              >
                {usuario?.name || "No disponible"}
              </div>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.sm,
                  fontWeight: FONT_WEIGHTS.medium,
                  marginBottom: SPACING[2],
                }}
              >
                Email
              </label>
              <div
                style={{
                  padding: SPACING[3],
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  color: COLORS.text,
                  fontWeight: FONT_WEIGHTS.medium,
                }}
              >
                {usuario?.email || "No disponible"}
              </div>
            </div>

          <div>
              <label
                style={{
                  display: "block",
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.sm,
                  fontWeight: FONT_WEIGHTS.medium,
                  marginBottom: SPACING[2],
                }}
              >
                Rol
              </label>
              <div
                style={{
                  padding: SPACING[3],
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  color: COLORS.text,
                  fontWeight: FONT_WEIGHTS.medium,
                }}
              >
                {usuario?.roles?.join(", ") || "No disponible"}
          </div>
        </div>

          <div>
              <label
                style={{
                  display: "block",
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.sm,
                  fontWeight: FONT_WEIGHTS.medium,
                  marginBottom: SPACING[2],
                }}
              >
                Miembro desde
              </label>
              <div
                style={{
                  padding: SPACING[3],
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: BORDER_RADIUS.lg,
                  color: COLORS.text,
                  fontWeight: FONT_WEIGHTS.medium,
                }}
              >
                {usuario?.created_at 
                  ? new Date(usuario.created_at).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  : "No disponible"
                }
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas de archivos */}
        <div
          style={{
            marginTop: SPACING[6],
            padding: SPACING[6],
            background: COLORS.surfaceLight,
            borderRadius: BORDER_RADIUS.xl,
            border: `1px solid ${COLORS.border}`,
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
            Almacenamiento Local
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: SPACING[4],
            }}
          >
            <div
              style={{
                padding: SPACING[4],
                background: COLORS.surface,
                borderRadius: BORDER_RADIUS.lg,
                border: `1px solid ${COLORS.border}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: SPACING[2] }}>📁</div>
              <div
                style={{
                  fontSize: FONT_SIZES.lg,
                  fontWeight: FONT_WEIGHTS.bold,
                  color: COLORS.primary,
                  marginBottom: SPACING[1],
                }}
              >
                Archivos Locales
              </div>
              <div
                style={{
                  fontSize: FONT_SIZES.sm,
                  color: COLORS.textSecondary,
                }}
              >
                Almacenamiento seguro en el servidor
              </div>
            </div>

            <div
              style={{
                padding: SPACING[4],
                background: COLORS.surface,
                borderRadius: BORDER_RADIUS.lg,
                border: `1px solid ${COLORS.border}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: SPACING[2] }}>🔒</div>
              <div
                style={{
                  fontSize: FONT_SIZES.lg,
                  fontWeight: FONT_WEIGHTS.bold,
                  color: COLORS.primary,
                  marginBottom: SPACING[1],
                }}
              >
                Acceso Privado
              </div>
              <div
                style={{
                  fontSize: FONT_SIZES.sm,
                  color: COLORS.textSecondary,
                }}
              >
                Solo usuarios autorizados
              </div>
        </div>

            <div
              style={{
                padding: SPACING[4],
                background: COLORS.surface,
                borderRadius: BORDER_RADIUS.lg,
                border: `1px solid ${COLORS.border}`,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: SPACING[2] }}>⚡</div>
              <div
                style={{
                  fontSize: FONT_SIZES.lg,
                  fontWeight: FONT_WEIGHTS.bold,
                  color: COLORS.primary,
                  marginBottom: SPACING[1],
                }}
              >
                Acceso Rápido
              </div>
              <div
                style={{
                  fontSize: FONT_SIZES.sm,
                  color: COLORS.textSecondary,
                }}
              >
                Sin dependencias externas
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilConfiguracion; 