<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
use App\Models\Curso;
use App\Models\Tarea;
use App\Models\Multimedia;

class FileStorageStats extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'files:stats {--detailed : Mostrar información detallada de archivos}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Muestra estadísticas del almacenamiento de archivos';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("📊 Estadísticas de Almacenamiento de Archivos");
        $this->info("=" . str_repeat("=", 50));

        $detailed = $this->option('detailed');

        // Estadísticas generales
        $this->showGeneralStats();

        // Estadísticas por categoría
        $this->showCategoryStats('profiles', '👤 Imágenes de Perfil', $detailed);
        $this->showCategoryStats('courses', '📚 Imágenes de Cursos', $detailed);
        $this->showCategoryStats('tasks', '📝 Imágenes de Tareas', $detailed);
        $this->showCategoryStats('multimedia', '🎥 Archivos Multimedia', $detailed);

        // Archivos no utilizados
        $this->showUnusedFiles();

        // Recomendaciones
        $this->showRecommendations();
    }

    /**
     * Mostrar estadísticas generales
     */
    private function showGeneralStats()
    {
        $this->info("\n📈 Estadísticas Generales:");
        
        $totalFiles = 0;
        $totalSize = 0;
        $categories = ['profiles', 'courses', 'tasks', 'multimedia'];

        foreach ($categories as $category) {
            $files = Storage::disk('public')->files($category);
            $totalFiles += count($files);
            
            foreach ($files as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
        }

        $this->line("   📁 Total de archivos: {$totalFiles}");
        $this->line("   💾 Espacio total usado: " . $this->formatBytes($totalSize));
        $this->line("   📅 Última limpieza: " . $this->getLastCleanupDate());
    }

    /**
     * Mostrar estadísticas por categoría
     */
    private function showCategoryStats($category, $title, $detailed = false)
    {
        $this->info("\n{$title}:");
        
        $files = Storage::disk('public')->files($category);
        $totalSize = 0;
        $fileTypes = [];

        foreach ($files as $file) {
            $size = Storage::disk('public')->size($file);
            $totalSize += $size;
            
            $extension = pathinfo($file, PATHINFO_EXTENSION);
            $fileTypes[$extension] = ($fileTypes[$extension] ?? 0) + 1;
        }

        $this->line("   📁 Archivos: " . count($files));
        $this->line("   💾 Tamaño total: " . $this->formatBytes($totalSize));
        
        if ($detailed && count($files) > 0) {
            $this->line("   📋 Tipos de archivo:");
            foreach ($fileTypes as $type => $count) {
                $this->line("      • .{$type}: {$count} archivos");
            }
        }

        // Mostrar archivos más grandes si es detallado
        if ($detailed && count($files) > 0) {
            $this->line("   📏 Archivos más grandes:");
            $fileSizes = [];
            foreach ($files as $file) {
                $fileSizes[$file] = Storage::disk('public')->size($file);
            }
            arsort($fileSizes);
            $topFiles = array_slice($fileSizes, 0, 5, true);
            
            foreach ($topFiles as $file => $size) {
                $filename = basename($file);
                $this->line("      • {$filename}: " . $this->formatBytes($size));
            }
        }
    }

    /**
     * Mostrar archivos no utilizados
     */
    private function showUnusedFiles()
    {
        $this->info("\n🔍 Archivos No Utilizados:");

        // Imágenes de perfil no utilizadas
        $profileFiles = Storage::disk('public')->files('profiles');
        $usedProfileImages = User::whereNotNull('avatar_url')
            ->pluck('avatar_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $unusedProfiles = array_filter($profileFiles, function($file) use ($usedProfileImages) {
            return !in_array(basename($file), $usedProfileImages);
        });

        if (count($unusedProfiles) > 0) {
            $this->warn("   👤 Imágenes de perfil no utilizadas: " . count($unusedProfiles));
            $totalSize = 0;
            foreach ($unusedProfiles as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
            $this->line("      💾 Espacio que se puede liberar: " . $this->formatBytes($totalSize));
        }

        // Imágenes de cursos no utilizadas
        $courseFiles = Storage::disk('public')->files('courses');
        $usedCourseImages = Curso::whereNotNull('imagen_url')
            ->pluck('imagen_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $unusedCourses = array_filter($courseFiles, function($file) use ($usedCourseImages) {
            return !in_array(basename($file), $usedCourseImages);
        });

        if (count($unusedCourses) > 0) {
            $this->warn("   📚 Imágenes de cursos no utilizadas: " . count($unusedCourses));
            $totalSize = 0;
            foreach ($unusedCourses as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
            $this->line("      💾 Espacio que se puede liberar: " . $this->formatBytes($totalSize));
        }

        // Imágenes de tareas no utilizadas
        $taskFiles = Storage::disk('public')->files('tasks');
        $usedTaskImages = Tarea::whereNotNull('imagen_url')
            ->pluck('imagen_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $unusedTasks = array_filter($taskFiles, function($file) use ($usedTaskImages) {
            return !in_array(basename($file), $usedTaskImages);
        });

        if (count($unusedTasks) > 0) {
            $this->warn("   📝 Imágenes de tareas no utilizadas: " . count($unusedTasks));
            $totalSize = 0;
            foreach ($unusedTasks as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
            $this->line("      💾 Espacio que se puede liberar: " . $this->formatBytes($totalSize));
        }

        // Archivos multimedia no utilizados
        $multimediaFiles = Storage::disk('public')->files('multimedia');
        $usedMultimediaFiles = Multimedia::whereNotNull('url')
            ->pluck('url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $unusedMultimedia = array_filter($multimediaFiles, function($file) use ($usedMultimediaFiles) {
            return !in_array(basename($file), $usedMultimediaFiles);
        });

        if (count($unusedMultimedia) > 0) {
            $this->warn("   🎥 Archivos multimedia no utilizados: " . count($unusedMultimedia));
            $totalSize = 0;
            foreach ($unusedMultimedia as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
            $this->line("      💾 Espacio que se puede liberar: " . $this->formatBytes($totalSize));
        }

        $totalUnused = count($unusedProfiles) + count($unusedCourses) + count($unusedTasks) + count($unusedMultimedia);
        if ($totalUnused === 0) {
            $this->info("   ✅ No hay archivos no utilizados");
        }
    }

    /**
     * Mostrar recomendaciones
     */
    private function showRecommendations()
    {
        $this->info("\n💡 Recomendaciones:");

        // Verificar espacio total
        $totalSize = 0;
        $categories = ['profiles', 'courses', 'tasks', 'multimedia'];
        
        foreach ($categories as $category) {
            $files = Storage::disk('public')->files($category);
            foreach ($files as $file) {
                $totalSize += Storage::disk('public')->size($file);
            }
        }

        if ($totalSize > 100 * 1024 * 1024) { // Más de 100MB
            $this->warn("   ⚠️  El almacenamiento está usando mucho espacio (" . $this->formatBytes($totalSize) . ")");
            $this->line("      💡 Considera ejecutar: php artisan files:cleanup");
        }

        // Verificar archivos antiguos
        $oldFiles = 0;
        $cutoffDate = now()->subDays(30);
        
        foreach ($categories as $category) {
            $files = Storage::disk('public')->files($category);
            foreach ($files as $file) {
                $filePath = Storage::disk('public')->path($file);
                if (filemtime($filePath) < $cutoffDate->timestamp) {
                    $oldFiles++;
                }
            }
        }

        if ($oldFiles > 10) {
            $this->warn("   ⏰ Hay {$oldFiles} archivos con más de 30 días");
            $this->line("      💡 Considera ejecutar: php artisan files:cleanup --days=30");
        }

        // Recomendaciones generales
        $this->line("   🔄 Ejecuta limpieza semanal: php artisan files:cleanup");
        $this->line("   📊 Monitorea el espacio: php artisan files:stats");
        $this->line("   🧪 Prueba antes de limpiar: php artisan files:cleanup --dry-run");
    }

    /**
     * Obtener fecha de última limpieza
     */
    private function getLastCleanupDate()
    {
        // Por ahora retornamos una fecha por defecto
        // En el futuro se puede implementar un log de limpiezas
        return "No registrada";
    }

    /**
     * Formatear bytes en formato legible
     */
    private function formatBytes($bytes, $precision = 2)
    {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];

        for ($i = 0; $bytes > 1024 && $i < count($units) - 1; $i++) {
            $bytes /= 1024;
        }

        return round($bytes, $precision) . ' ' . $units[$i];
    }
} 