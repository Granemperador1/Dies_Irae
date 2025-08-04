import React from 'react';
import {
  COLORS,
  FONT_SIZES,
  FONT_WEIGHTS,
  SPACING,
  BORDER_RADIUS,
} from '../theme/branding/branding';

const ContenidoLeccion = ({ contenido, onRecursoClick }) => {
  // Función para procesar el contenido y detectar secciones especiales
  const procesarContenido = (texto) => {
    if (!texto) return [];
    
    const lineas = texto.split('\n');
    const secciones = [];
    let seccionActual = { tipo: 'texto', contenido: [] };
    
    lineas.forEach((linea, index) => {
      // Detectar títulos de sección (líneas que empiezan con **)
      if (linea.trim().startsWith('**') && linea.trim().endsWith('**')) {
        if (seccionActual.contenido.length > 0) {
          secciones.push(seccionActual);
        }
        seccionActual = { 
          tipo: 'titulo', 
          contenido: linea.trim().replace(/\*\*/g, '') 
        };
        secciones.push(seccionActual);
        seccionActual = { tipo: 'texto', contenido: [] };
      }
      // Detectar recursos complementarios (líneas con emojis)
      else if (linea.trim().match(/^[🎥📖🛠️📊📱]/)) {
        if (seccionActual.contenido.length > 0) {
          secciones.push(seccionActual);
        }
        seccionActual = { 
          tipo: 'recurso', 
          contenido: linea.trim() 
        };
        secciones.push(seccionActual);
        seccionActual = { tipo: 'texto', contenido: [] };
      }
      // Detectar listas (líneas que empiezan con •)
      else if (linea.trim().startsWith('•')) {
        if (seccionActual.tipo !== 'lista') {
          if (seccionActual.contenido.length > 0) {
            secciones.push(seccionActual);
          }
          seccionActual = { tipo: 'lista', contenido: [] };
        }
        seccionActual.contenido.push(linea.trim());
      }
      // Detectar actividades (líneas que empiezan con número)
      else if (linea.trim().match(/^\d+\./)) {
        if (seccionActual.tipo !== 'actividad') {
          if (seccionActual.contenido.length > 0) {
            secciones.push(seccionActual);
          }
          seccionActual = { tipo: 'actividad', contenido: [] };
        }
        seccionActual.contenido.push(linea.trim());
      }
      // Texto normal
      else if (linea.trim() !== '') {
        if (seccionActual.tipo !== 'texto') {
          if (seccionActual.contenido.length > 0) {
            secciones.push(seccionActual);
          }
          seccionActual = { tipo: 'texto', contenido: [] };
        }
        seccionActual.contenido.push(linea);
      }
    });
    
    if (seccionActual.contenido.length > 0) {
      secciones.push(seccionActual);
    }
    
    return secciones;
  };

  const secciones = procesarContenido(contenido);

  const handleRecursoClick = (contenido) => {
    if (onRecursoClick) {
      onRecursoClick(contenido);
    }
  };

  const renderizarSeccion = (seccion, index) => {
    switch (seccion.tipo) {
      case 'titulo':
        return (
          <h4
            key={index}
            style={{
              fontSize: FONT_SIZES.lg,
              fontWeight: FONT_WEIGHTS.bold,
              color: COLORS.primary,
              marginTop: SPACING[4],
              marginBottom: SPACING[2],
            }}
          >
            {seccion.contenido}
          </h4>
        );
      
             case 'recurso':
         return (
           <div
             key={index}
             style={{
               background: COLORS.accent + '20',
               borderRadius: BORDER_RADIUS.sm,
               padding: SPACING[3],
               marginTop: SPACING[2],
               marginBottom: SPACING[2],
               borderLeft: `4px solid ${COLORS.accent}`,
               cursor: 'pointer',
               transition: 'all 0.2s ease',
             }}
             onClick={() => handleRecursoClick(seccion.contenido)}
             onMouseEnter={(e) => {
               e.target.style.background = COLORS.accent + '30';
               e.target.style.transform = 'translateY(-1px)';
             }}
             onMouseLeave={(e) => {
               e.target.style.background = COLORS.accent + '20';
               e.target.style.transform = 'translateY(0)';
             }}
           >
             <span style={{ fontSize: FONT_SIZES.sm, color: COLORS.text }}>
               {seccion.contenido}
             </span>
           </div>
         );
      
      case 'lista':
        return (
          <ul
            key={index}
            style={{
              marginTop: SPACING[2],
              marginBottom: SPACING[2],
              paddingLeft: SPACING[4],
            }}
          >
            {seccion.contenido.map((item, itemIndex) => (
              <li
                key={itemIndex}
                style={{
                  marginBottom: SPACING[1],
                  color: COLORS.text,
                  fontSize: FONT_SIZES.sm,
                }}
              >
                {item.replace('•', '').trim()}
              </li>
            ))}
          </ul>
        );
      
      case 'actividad':
        return (
          <div
            key={index}
            style={{
              background: COLORS.primary + '20',
              borderRadius: BORDER_RADIUS.sm,
              padding: SPACING[3],
              marginTop: SPACING[2],
              marginBottom: SPACING[2],
              borderLeft: `4px solid ${COLORS.primary}`,
            }}
          >
            <h5
              style={{
                fontSize: FONT_SIZES.sm,
                fontWeight: FONT_WEIGHTS.semibold,
                color: COLORS.primary,
                marginBottom: SPACING[2],
              }}
            >
              Actividades:
            </h5>
            <ol style={{ paddingLeft: SPACING[4] }}>
              {seccion.contenido.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  style={{
                    marginBottom: SPACING[1],
                    color: COLORS.text,
                    fontSize: FONT_SIZES.sm,
                  }}
                >
                  {item.replace(/^\d+\./, '').trim()}
                </li>
              ))}
            </ol>
          </div>
        );
      
      default:
        return (
          <div
            key={index}
            style={{
              marginTop: SPACING[2],
              marginBottom: SPACING[2],
              lineHeight: 1.6,
            }}
          >
            {seccion.contenido.map((linea, lineaIndex) => (
              <p
                key={lineaIndex}
                style={{
                  marginBottom: SPACING[1],
                  color: COLORS.text,
                  fontSize: FONT_SIZES.sm,
                }}
              >
                {linea}
              </p>
            ))}
          </div>
        );
    }
  };

  return (
    <div style={{ width: '100%' }}>
      {secciones.map((seccion, index) => renderizarSeccion(seccion, index))}
    </div>
  );
};

export default ContenidoLeccion; 