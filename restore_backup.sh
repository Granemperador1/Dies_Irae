#!/bin/bash

# 🔄 Script de Restauración - MINDSCHOOL LMS
# 📅 Versión: 1.0
# 🎯 Backup: 20250804_073249

echo "🔄 Iniciando restauración del backup de MINDSCHOOL LMS..."
echo "📅 Backup del: 4 de Agosto, 2025 - 07:33"
echo ""

# Verificar si existe el backup
if [ ! -f "backup_completo_mindschool_20250804_073249.tar.gz" ]; then
    echo "❌ Error: No se encontró el archivo de backup"
    echo "📁 Archivos disponibles:"
    ls -la *.tar.gz
    exit 1
fi

echo "✅ Backup encontrado: backup_completo_mindschool_20250804_073249.tar.gz"
echo "📦 Tamaño: $(du -h backup_completo_mindschool_20250804_073249.tar.gz | cut -f1)"
echo ""

# Crear directorio de restauración
RESTORE_DIR="mindschool_restored_$(date +%Y%m%d_%H%M%S)"
echo "📁 Creando directorio de restauración: $RESTORE_DIR"
mkdir -p $RESTORE_DIR
cd $RESTORE_DIR

# Extraer backup
echo "📦 Extrayendo backup..."
tar -xzf ../backup_completo_mindschool_20250804_073249.tar.gz

echo ""
echo "✅ Backup extraído exitosamente"
echo "📁 Contenido del directorio:"
ls -la

echo ""
echo "🔧 Configurando Backend (Laravel)..."

# Configurar backend
if [ -d "backend" ]; then
    cd backend
    
    echo "📦 Instalando dependencias de PHP..."
    composer install --no-dev --optimize-autoloader
    
    echo "📋 Copiando archivo de configuración..."
    cp .env.example .env
    
    echo "🔑 Generando clave de aplicación..."
    php artisan key:generate
    
    echo "📊 Configurando base de datos..."
    echo "⚠️  IMPORTANTE: Edita el archivo .env con tus credenciales de base de datos"
    echo "   - DB_HOST=localhost"
    echo "   - DB_PORT=3306"
    echo "   - DB_DATABASE=mindschool"
    echo "   - DB_USERNAME=tu_usuario"
    echo "   - DB_PASSWORD=tu_password"
    
    echo ""
    echo "🗄️  Ejecutando migraciones..."
    php artisan migrate --force
    
    echo "🌱 Ejecutando seeders..."
    php artisan db:seed --force
    
    echo "🔧 Optimizando Laravel..."
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    
    cd ..
else
    echo "❌ Error: No se encontró el directorio backend"
    exit 1
fi

echo ""
echo "⚛️  Configurando Frontend (React)..."

# Configurar frontend
if [ -d "frontend" ]; then
    cd frontend
    
    echo "📦 Instalando dependencias de Node.js..."
    npm install
    
    echo "🔧 Configurando variables de entorno..."
    if [ ! -f ".env" ]; then
        echo "VITE_API_URL=http://localhost:8000/api" > .env
    fi
    
    echo "🏗️  Construyendo aplicación..."
    npm run build
    
    cd ..
else
    echo "❌ Error: No se encontró el directorio frontend"
    exit 1
fi

echo ""
echo "🎉 ¡Restauración completada exitosamente!"
echo ""
echo "📋 Próximos pasos:"
echo "1. 🔧 Editar backend/.env con credenciales de base de datos"
echo "2. 🗄️  Verificar que MySQL esté ejecutándose"
echo "3. 🚀 Iniciar servidor backend: cd backend && php artisan serve"
echo "4. ⚛️  Iniciar servidor frontend: cd frontend && npm run dev"
echo ""
echo "🔑 Credenciales de prueba:"
echo "   - Admin: admin@mindschool.com / password"
echo "   - Profesor: profesor@mindschool.com / password"
echo "   - Estudiante: estudiante@mindschool.com / password"
echo ""
echo "📁 Directorio restaurado: $RESTORE_DIR"
echo "🎯 ¡El proyecto está listo para usar!" 