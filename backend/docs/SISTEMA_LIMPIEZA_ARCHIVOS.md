# 🧹 Sistema de Limpieza Automática de Archivos - MindSchool

## 📋 Descripción General

El sistema de limpieza automática de archivos de MindSchool está diseñado para mantener el almacenamiento local organizado y eficiente, eliminando archivos no utilizados y liberando espacio en disco.

## 🎯 Características Principales

### ✅ Comandos Artisan Disponibles

#### 1. `php artisan files:cleanup`
Limpia archivos no utilizados del almacenamiento local.

**Opciones:**
- `--days=30` - Archivos más antiguos de N días (default: 30)
- `--dry-run` - Solo mostrar archivos que se eliminarían sin eliminarlos

**Ejemplos:**
```bash
# Limpieza normal (30 días)
php artisan files:cleanup

# Limpieza de archivos de 7 días
php artisan files:cleanup --days=7

# Simular limpieza sin eliminar
php artisan files:cleanup --dry-run
```

#### 2. `php artisan files:stats`
Muestra estadísticas detalladas del almacenamiento de archivos.

**Opciones:**
- `--detailed` - Mostrar información detallada de archivos

**Ejemplos:**
```bash
# Estadísticas básicas
php artisan files:stats

# Estadísticas detalladas
php artisan files:stats --detailed
```

### ✅ Script de Automatización

#### Archivo: `scripts/cleanup-scheduler.sh`

Script bash para automatizar las limpiezas y programarlas con cron.

**Uso:**
```bash
# Mostrar ayuda
./scripts/cleanup-scheduler.sh --help

# Limpieza normal (30 días)
./scripts/cleanup-scheduler.sh

# Limpieza de archivos de 7 días
./scripts/cleanup-scheduler.sh -d 7

# Simular limpieza
./scripts/cleanup-scheduler.sh --dry-run

# Solo estadísticas
./scripts/cleanup-scheduler.sh --stats

# Forzar ejecución sin confirmación
./scripts/cleanup-scheduler.sh --force
```

## 🔧 Configuración

### Programación con Cron

Para programar limpiezas automáticas, edita el crontab:

```bash
# Editar crontab
crontab -e

# Agregar una de estas líneas:
# Limpieza semanal (domingos a las 2:00 AM)
0 2 * * 0 /home/saul/Documentos/final/mindschool/backend/scripts/cleanup-scheduler.sh

# Limpieza diaria (todos los días a las 3:00 AM)
0 3 * * * /home/saul/Documentos/final/mindschool/backend/scripts/cleanup-scheduler.sh

# Limpieza mensual (primer domingo del mes a las 1:00 AM)
0 1 1-7 * 0 /home/saul/Documentos/final/mindschool/backend/scripts/cleanup-scheduler.sh
```

### Configuración del Proyecto

El script está configurado para el proyecto MindSchool en:
- **Ruta del proyecto:** `/home/saul/Documentos/final/mindschool/backend`
- **Archivo de log:** `storage/logs/cleanup.log`
- **Días por defecto:** 30 días

## 📁 Tipos de Archivos Gestionados

### 1. 👤 Imágenes de Perfil (`profiles/`)
- **Ubicación:** `storage/app/public/profiles/`
- **Tipos permitidos:** JPG, PNG, GIF
- **Tamaño máximo:** 2MB
- **Limpieza:** Archivos no referenciados en la tabla `users`

### 2. 📚 Imágenes de Cursos (`courses/`)
- **Ubicación:** `storage/app/public/courses/`
- **Tipos permitidos:** JPG, PNG, GIF
- **Tamaño máximo:** 2MB
- **Limpieza:** Archivos no referenciados en la tabla `cursos`

### 3. 📝 Imágenes de Tareas (`tasks/`)
- **Ubicación:** `storage/app/public/tasks/`
- **Tipos permitidos:** JPG, PNG, GIF
- **Tamaño máximo:** 2MB
- **Limpieza:** Archivos no referenciados en la tabla `tareas`

### 4. 🎥 Archivos Multimedia (`multimedia/`)
- **Ubicación:** `storage/app/public/multimedia/`
- **Tipos permitidos:** MP4, AVI, MOV, PDF, DOC, DOCX, PPT, PPTX, TXT
- **Tamaño máximo:** 10MB
- **Limpieza:** Archivos no referenciados en la tabla `multimedia`

### 5. 🗂️ Archivos Temporales
- **Patrones:** `test.txt`, `temp_*`, `tmp_*`
- **Limpieza:** Archivos con más de 30 días de antigüedad

## 🔍 Criterios de Limpieza

### Archivos Considerados para Eliminación

1. **Archivos no referenciados:** No están asociados a ningún registro en la base de datos
2. **Archivos antiguos:** Más antiguos que el número de días especificado (default: 30)
3. **Archivos temporales:** Con patrones específicos y más de 30 días

### Archivos Protegidos

1. **Archivos en uso:** Referenciados en la base de datos
2. **Archivos recientes:** Menos antiguos que el límite de días
3. **Archivos del sistema:** Necesarios para el funcionamiento

## 📊 Monitoreo y Logs

### Archivo de Log
- **Ubicación:** `storage/logs/cleanup.log`
- **Formato:** `[YYYY-MM-DD HH:MM:SS] Mensaje`
- **Contenido:** Todas las operaciones de limpieza

### Estadísticas Disponibles
- Total de archivos por categoría
- Espacio usado por categoría
- Archivos no utilizados
- Recomendaciones de limpieza

## 🚨 Seguridad y Precauciones

### Modo Dry Run
Siempre prueba primero con `--dry-run` para ver qué archivos se eliminarían:

```bash
php artisan files:cleanup --dry-run
./scripts/cleanup-scheduler.sh --dry-run
```

### Confirmación Interactiva
El script solicita confirmación antes de eliminar archivos (excepto con `--force`).

### Logs Detallados
Todas las operaciones se registran en el archivo de log para auditoría.

## 🔧 Mantenimiento

### Verificación Regular
```bash
# Verificar estadísticas semanalmente
php artisan files:stats

# Revisar logs de limpieza
tail -f storage/logs/cleanup.log
```

### Limpieza Manual
```bash
# Limpieza de emergencia (archivos muy antiguos)
php artisan files:cleanup --days=7

# Limpieza completa (todos los archivos no utilizados)
php artisan files:cleanup --days=1
```

## 📈 Métricas y Alertas

### Alertas Automáticas
- **Espacio alto:** Más de 100MB de archivos
- **Archivos antiguos:** Más de 10 archivos con 30+ días
- **Archivos no utilizados:** Cualquier archivo no referenciado

### Recomendaciones
- Ejecutar limpieza semanal
- Monitorear espacio mensualmente
- Revisar logs después de cada limpieza

## 🛠️ Solución de Problemas

### Problemas Comunes

1. **Error de permisos:**
   ```bash
   chmod +x scripts/cleanup-scheduler.sh
   ```

2. **Ruta incorrecta del proyecto:**
   Editar `PROJECT_PATH` en `scripts/cleanup-scheduler.sh`

3. **Logs no se crean:**
   ```bash
   mkdir -p storage/logs
   ```

4. **Comando no encontrado:**
   ```bash
   php artisan list | grep files
   ```

### Verificación del Sistema
```bash
# Verificar que los comandos funcionan
php artisan files:stats

# Verificar que el script funciona
./scripts/cleanup-scheduler.sh --stats

# Verificar permisos de almacenamiento
ls -la storage/app/public/
```

## 📚 Referencias

- **Laravel Storage:** https://laravel.com/docs/storage
- **Cron Jobs:** https://crontab.guru/
- **Bash Scripting:** https://www.gnu.org/software/bash/

## 🤝 Contribución

Para mejorar el sistema de limpieza:

1. Revisar los criterios de limpieza
2. Agregar nuevos tipos de archivo si es necesario
3. Mejorar las métricas y alertas
4. Optimizar el rendimiento

---

**Última actualización:** $(date)
**Versión:** 1.0.0
**Mantenido por:** Equipo MindSchool 