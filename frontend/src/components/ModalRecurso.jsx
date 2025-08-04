import React from 'react';
import {
  COLORS,
  FONT_SIZES,
  FONT_WEIGHTS,
  SPACING,
  BORDER_RADIUS,
  SHADOWS,
} from '../theme/branding/branding';

const ModalRecurso = ({ isOpen, onClose, recurso }) => {
  if (!isOpen || !recurso) return null;

  // Función para extraer información del recurso
  const extraerInfoRecurso = (texto) => {
    const esVideo = texto.includes('🎥');
    const esArticulo = texto.includes('📖');
    const esHerramienta = texto.includes('🛠️');
    const esEjercicio = texto.includes('📊');
    const esEjemplo = texto.includes('📱');

    // Extraer título del recurso
    const tituloMatch = texto.match(/\*\*(.*?)\*\*/);
    const titulo = tituloMatch ? tituloMatch[1] : texto;

    // Extraer duración si es video
    const duracionMatch = texto.match(/\((\d+)\s*min\)/);
    const duracion = duracionMatch ? duracionMatch[1] : null;

    return {
      tipo: esVideo ? 'video' : esArticulo ? 'articulo' : esHerramienta ? 'herramienta' : esEjercicio ? 'ejercicio' : esEjemplo ? 'ejemplo' : 'recurso',
      titulo,
      duracion,
      textoCompleto: texto
    };
  };

  const infoRecurso = extraerInfoRecurso(recurso);

  // Función para obtener el enlace del recurso basado en el título
  const obtenerEnlaceRecurso = (titulo) => {
    const tituloLower = titulo.toLowerCase();
    
    // Videos educativos
    if (tituloLower.includes('resolución de sistemas')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }
    if (tituloLower.includes('aplicaciones prácticas')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }
    if (tituloLower.includes('psicología del color')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }
    if (tituloLower.includes('prototipado rápido')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }
    if (tituloLower.includes('componentes básicos')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }
    if (tituloLower.includes('gráficas de funciones')) {
      return 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'; // Placeholder
    }

    // Artículos
    if (tituloLower.includes('historia del álgebra')) {
      return 'https://es.wikipedia.org/wiki/Historia_del_%C3%A1lgebra';
    }
    if (tituloLower.includes('principios de gestalt')) {
      return 'https://uxplanet.org/gestalt-principles-in-ui-design-6b75ca394781';
    }
    if (tituloLower.includes('errores comunes')) {
      return 'https://uxdesign.cc/10-common-usability-testing-mistakes-to-avoid-8c8c8c8c8c8c';
    }

    // Herramientas
    if (tituloLower.includes('calculadora online')) {
      return 'https://www.wolframalpha.com/';
    }
    if (tituloLower.includes('color wheel')) {
      return 'https://colorhunt.co/';
    }
    if (tituloLower.includes('template')) {
      return 'https://github.com/react-native-community/react-native-template-typescript';
    }

    // Ejercicios
    if (tituloLower.includes('ejercicios interactivos')) {
      return 'https://www.khanacademy.org/math/algebra';
    }
    if (tituloLower.includes('ejemplos')) {
      return 'https://reactnative.dev/docs/components-and-apis';
    }

    // Default
    return 'https://www.google.com/search?q=' + encodeURIComponent(titulo);
  };

  const enlace = obtenerEnlaceRecurso(infoRecurso.titulo);

  const getIcono = (tipo) => {
    switch (tipo) {
      case 'video': return '🎥';
      case 'articulo': return '📖';
      case 'herramienta': return '🛠️';
      case 'ejercicio': return '📊';
      case 'ejemplo': return '📱';
      default: return '📚';
    }
  };

  const getColorFondo = (tipo) => {
    switch (tipo) {
      case 'video': return COLORS.primary + '20';
      case 'articulo': return COLORS.accent + '20';
      case 'herramienta': return '#10b981' + '20';
      case 'ejercicio': return '#f59e0b' + '20';
      case 'ejemplo': return '#8b5cf6' + '20';
      default: return COLORS.accent + '20';
    }
  };

  const getColorBorde = (tipo) => {
    switch (tipo) {
      case 'video': return COLORS.primary;
      case 'articulo': return COLORS.accent;
      case 'herramienta': return '#10b981';
      case 'ejercicio': return '#f59e0b';
      case 'ejemplo': return '#8b5cf6';
      default: return COLORS.accent;
    }
  };

  return (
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
        zIndex: 3000,
        padding: SPACING[5],
      }}
    >
      <div
        style={{
          background: COLORS.surface,
          borderRadius: BORDER_RADIUS.lg,
          padding: SPACING[6],
          maxWidth: 600,
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          position: "relative",
          boxShadow: SHADOWS.xl,
        }}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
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
              background: getColorFondo(infoRecurso.tipo),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
              marginBottom: SPACING[4],
              fontSize: "32px",
              border: `3px solid ${getColorBorde(infoRecurso.tipo)}`,
            }}>
              {getIcono(infoRecurso.tipo)}
            </div>
            <h2
              style={{
                fontSize: FONT_SIZES["2xl"],
                fontWeight: FONT_WEIGHTS.bold,
                color: COLORS.text,
                marginBottom: SPACING[2],
              }}
            >
              {infoRecurso.titulo}
            </h2>
            {infoRecurso.duracion && (
              <p
                style={{
                  color: COLORS.textSecondary,
                  fontSize: FONT_SIZES.lg,
                  marginBottom: SPACING[2],
                }}
              >
                Duración: {infoRecurso.duracion} minutos
              </p>
            )}
          </div>

          {/* Información del recurso */}
          <div style={{ marginBottom: SPACING[6] }}>
            <h3
              style={{
                fontSize: FONT_SIZES.xl,
                fontWeight: FONT_WEIGHTS.semibold,
                color: COLORS.text,
                marginBottom: SPACING[4],
              }}
            >
              Descripción del Recurso
            </h3>
            <div style={{
              background: COLORS.background,
              borderRadius: BORDER_RADIUS.md,
              padding: SPACING[4],
              lineHeight: 1.6,
              fontSize: FONT_SIZES.base,
              color: COLORS.text,
            }}>
              {infoRecurso.tipo === 'video' && (
                <p>Este video educativo te ayudará a comprender mejor los conceptos de la lección. Incluye ejemplos prácticos y explicaciones detalladas.</p>
              )}
              {infoRecurso.tipo === 'articulo' && (
                <p>Este artículo complementario profundiza en los temas de la lección, proporcionando contexto adicional y casos de estudio.</p>
              )}
              {infoRecurso.tipo === 'herramienta' && (
                <p>Esta herramienta digital te permitirá practicar los conceptos aprendidos de manera interactiva y visual.</p>
              )}
              {infoRecurso.tipo === 'ejercicio' && (
                <p>Estos ejercicios interactivos te ayudarán a consolidar tu aprendizaje a través de la práctica.</p>
              )}
              {infoRecurso.tipo === 'ejemplo' && (
                <p>Estos ejemplos te mostrarán aplicaciones reales de los conceptos aprendidos en la lección.</p>
              )}
            </div>
          </div>

          {/* Botones de acción */}
          <div style={{ display: "flex", gap: SPACING[3], justifyContent: "center" }}>
            <a
              href={enlace}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: getColorBorde(infoRecurso.tipo),
                color: COLORS.surface,
                border: "none",
                borderRadius: BORDER_RADIUS.md,
                padding: `${SPACING[3]} ${SPACING[6]}`,
                fontSize: FONT_SIZES.base,
                fontWeight: FONT_WEIGHTS.semibold,
                cursor: "pointer",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: SPACING[2],
              }}
            >
              {infoRecurso.tipo === 'video' ? '🎥 Ver Video' : 
               infoRecurso.tipo === 'articulo' ? '📖 Leer Artículo' :
               infoRecurso.tipo === 'herramienta' ? '🛠️ Usar Herramienta' :
               infoRecurso.tipo === 'ejercicio' ? '📊 Hacer Ejercicios' :
               infoRecurso.tipo === 'ejemplo' ? '📱 Ver Ejemplos' : '📚 Abrir Recurso'}
            </a>
            <button
              onClick={onClose}
              style={{
                background: "transparent",
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
                borderRadius: BORDER_RADIUS.md,
                padding: `${SPACING[3]} ${SPACING[6]}`,
                fontSize: FONT_SIZES.base,
                fontWeight: FONT_WEIGHTS.semibold,
                cursor: "pointer",
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalRecurso; 