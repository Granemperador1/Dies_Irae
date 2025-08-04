#!/bin/bash

# Script de limpieza automática de archivos para MindSchool
# Este script se puede programar con cron para ejecutarse automáticamente

# Configuración
PROJECT_PATH="/home/saul/Documentos/final/mindschool/backend"
LOG_FILE="$PROJECT_PATH/storage/logs/cleanup.log"
DAYS_OLD=30

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para logging
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Función para mostrar ayuda
show_help() {
    echo "🧹 Script de Limpieza Automática - MindSchool"
    echo ""
    echo "Uso: $0 [OPCIONES]"
    echo ""
    echo "Opciones:"
    echo "  -h, --help          Mostrar esta ayuda"
    echo "  -d, --days N        Archivos más antiguos de N días (default: 30)"
    echo "  --dry-run           Solo mostrar archivos que se eliminarían"
    echo "  --stats             Solo mostrar estadísticas"
    echo "  --force             Forzar ejecución sin confirmación"
    echo ""
    echo "Ejemplos:"
    echo "  $0                    # Limpieza normal (30 días)"
    echo "  $0 -d 7              # Limpieza de archivos de 7 días"
    echo "  $0 --dry-run         # Simular limpieza"
    echo "  $0 --stats           # Solo estadísticas"
    echo ""
    echo "Para programar con cron (limpieza semanal):"
    echo "  0 2 * * 0 $0        # Domingos a las 2:00 AM"
}

# Función para verificar si estamos en el directorio correcto
check_environment() {
    if [ ! -f "$PROJECT_PATH/artisan" ]; then
        echo -e "${RED}❌ Error: No se encontró el archivo artisan en $PROJECT_PATH${NC}"
        echo "   Asegúrate de que la ruta del proyecto sea correcta"
        exit 1
    fi

    if [ ! -d "$PROJECT_PATH/storage/logs" ]; then
        mkdir -p "$PROJECT_PATH/storage/logs"
    fi

    log_message "🚀 Iniciando script de limpieza automática"
    log_message "📁 Directorio del proyecto: $PROJECT_PATH"
}

# Función para mostrar estadísticas
show_stats() {
    log_message "📊 Mostrando estadísticas de almacenamiento..."
    cd "$PROJECT_PATH"
    php artisan files:stats --detailed
    log_message "✅ Estadísticas mostradas correctamente"
}

# Función para ejecutar limpieza
run_cleanup() {
    local days=$1
    local dry_run=$2
    local force=$3

    log_message "🧹 Iniciando limpieza de archivos..."
    log_message "📅 Archivos más antiguos de $days días serán procesados"

    if [ "$dry_run" = "true" ]; then
        log_message "🔍 Modo DRY RUN - No se eliminarán archivos"
        cd "$PROJECT_PATH"
        php artisan files:cleanup --days="$days" --dry-run
    else
        if [ "$force" != "true" ]; then
            echo -e "${YELLOW}⚠️  ¿Estás seguro de que quieres eliminar archivos no utilizados?${NC}"
            echo -e "${YELLOW}   Esto eliminará archivos más antiguos de $days días que no están en uso.${NC}"
            read -p "   Continuar? (y/N): " -n 1 -r
            echo
            if [[ ! $REPLY =~ ^[Yy]$ ]]; then
                log_message "❌ Limpieza cancelada por el usuario"
                exit 0
            fi
        fi

        cd "$PROJECT_PATH"
        php artisan files:cleanup --days="$days"
    fi

    log_message "✅ Limpieza completada"
}

# Función para mostrar resumen
show_summary() {
    log_message "📋 Resumen de la ejecución:"
    log_message "   📁 Proyecto: MindSchool"
    echo -e "${GREEN}✅ Script ejecutado correctamente${NC}"
    echo -e "${BLUE}📝 Log guardado en: $LOG_FILE${NC}"
}

# Función principal
main() {
    local days=30
    local dry_run=false
    local stats_only=false
    local force=false

    # Parsear argumentos
    while [[ $# -gt 0 ]]; do
        case $1 in
            -h|--help)
                show_help
                exit 0
                ;;
            -d|--days)
                days="$2"
                shift 2
                ;;
            --dry-run)
                dry_run=true
                shift
                ;;
            --stats)
                stats_only=true
                shift
                ;;
            --force)
                force=true
                shift
                ;;
            *)
                echo -e "${RED}❌ Opción desconocida: $1${NC}"
                show_help
                exit 1
                ;;
        esac
    done

    # Verificar entorno
    check_environment

    # Ejecutar según la opción
    if [ "$stats_only" = "true" ]; then
        show_stats
    else
        run_cleanup "$days" "$dry_run" "$force"
    fi

    # Mostrar resumen
    show_summary
}

# Ejecutar función principal
main "$@" 