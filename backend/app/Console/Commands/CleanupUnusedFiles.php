<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Curso;
use App\Models\Tarea;
use App\Models\Multimedia;
use Carbon\Carbon;

class CleanupUnusedFiles extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'files:cleanup {--days=30 : Días de antigüedad para considerar archivos como no utilizados} {--dry-run : Solo mostrar archivos que se eliminarían sin eliminarlos}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Limpia archivos no utilizados del almacenamiento local';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $days = $this->option('days');
        $dryRun = $this->option('dry-run');
        $cutoffDate = Carbon::now()->subDays($days);

        $this->info("🧹 Iniciando limpieza de archivos no utilizados...");
        $this->info("📅 Archivos más antiguos de {$days} días serán considerados para eliminación");
        
        if ($dryRun) {
            $this->warn("🔍 Modo DRY RUN - No se eliminarán archivos");
        }

        $totalDeleted = 0;
        $totalSize = 0;

        // Limpiar archivos de perfil no utilizados
        $this->cleanupProfileImages($cutoffDate, $dryRun, $totalDeleted, $totalSize);

        // Limpiar imágenes de cursos no utilizadas
        $this->cleanupCourseImages($cutoffDate, $dryRun, $totalDeleted, $totalSize);

        // Limpiar imágenes de tareas no utilizadas
        $this->cleanupTaskImages($cutoffDate, $dryRun, $totalDeleted, $totalSize);

        // Limpiar archivos multimedia no utilizados
        $this->cleanupMultimediaFiles($cutoffDate, $dryRun, $totalDeleted, $totalSize);

        // Limpiar archivos temporales
        $this->cleanupTempFiles($cutoffDate, $dryRun, $totalDeleted, $totalSize);

        $this->newLine();
        $this->info("✅ Limpieza completada:");
        $this->info("   📁 Archivos eliminados: {$totalDeleted}");
        $this->info("   💾 Espacio liberado: " . $this->formatBytes($totalSize));
        
        if ($dryRun) {
            $this->warn("🔍 Estos archivos se habrían eliminado en modo normal");
        }
    }

    /**
     * Limpiar imágenes de perfil no utilizadas
     */
    private function cleanupProfileImages($cutoffDate, $dryRun, &$totalDeleted, &$totalSize)
    {
        $this->info("\n👤 Limpiando imágenes de perfil...");

        $profileFiles = Storage::disk('public')->files('profiles');
        $usedProfileImages = User::whereNotNull('avatar_url')
            ->pluck('avatar_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $deleted = 0;
        $size = 0;

        foreach ($profileFiles as $file) {
            $filename = basename($file);
            $filePath = Storage::disk('public')->path($file);
            $fileTime = filemtime($filePath);

            // Verificar si el archivo está en uso
            if (!in_array($filename, $usedProfileImages) && $fileTime < $cutoffDate->timestamp) {
                $fileSize = Storage::disk('public')->size($file);
                
                if (!$dryRun) {
                    Storage::disk('public')->delete($file);
                }
                
                $deleted++;
                $size += $fileSize;
                
                $this->line("   🗑️  {$filename} (" . $this->formatBytes($fileSize) . ")");
            }
        }

        $totalDeleted += $deleted;
        $totalSize += $size;

        $this->info("   ✅ {$deleted} imágenes de perfil procesadas");
    }

    /**
     * Limpiar imágenes de cursos no utilizadas
     */
    private function cleanupCourseImages($cutoffDate, $dryRun, &$totalDeleted, &$totalSize)
    {
        $this->info("\n📚 Limpiando imágenes de cursos...");

        $courseFiles = Storage::disk('public')->files('courses');
        $usedCourseImages = Curso::whereNotNull('imagen_url')
            ->pluck('imagen_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $deleted = 0;
        $size = 0;

        foreach ($courseFiles as $file) {
            $filename = basename($file);
            $filePath = Storage::disk('public')->path($file);
            $fileTime = filemtime($filePath);

            if (!in_array($filename, $usedCourseImages) && $fileTime < $cutoffDate->timestamp) {
                $fileSize = Storage::disk('public')->size($file);
                
                if (!$dryRun) {
                    Storage::disk('public')->delete($file);
                }
                
                $deleted++;
                $size += $fileSize;
                
                $this->line("   🗑️  {$filename} (" . $this->formatBytes($fileSize) . ")");
            }
        }

        $totalDeleted += $deleted;
        $totalSize += $size;

        $this->info("   ✅ {$deleted} imágenes de cursos procesadas");
    }

    /**
     * Limpiar imágenes de tareas no utilizadas
     */
    private function cleanupTaskImages($cutoffDate, $dryRun, &$totalDeleted, &$totalSize)
    {
        $this->info("\n📝 Limpiando imágenes de tareas...");

        $taskFiles = Storage::disk('public')->files('tasks');
        $usedTaskImages = Tarea::whereNotNull('imagen_url')
            ->pluck('imagen_url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $deleted = 0;
        $size = 0;

        foreach ($taskFiles as $file) {
            $filename = basename($file);
            $filePath = Storage::disk('public')->path($file);
            $fileTime = filemtime($filePath);

            if (!in_array($filename, $usedTaskImages) && $fileTime < $cutoffDate->timestamp) {
                $fileSize = Storage::disk('public')->size($file);
                
                if (!$dryRun) {
                    Storage::disk('public')->delete($file);
                }
                
                $deleted++;
                $size += $fileSize;
                
                $this->line("   🗑️  {$filename} (" . $this->formatBytes($fileSize) . ")");
            }
        }

        $totalDeleted += $deleted;
        $totalSize += $size;

        $this->info("   ✅ {$deleted} imágenes de tareas procesadas");
    }

    /**
     * Limpiar archivos multimedia no utilizados
     */
    private function cleanupMultimediaFiles($cutoffDate, $dryRun, &$totalDeleted, &$totalSize)
    {
        $this->info("\n🎥 Limpiando archivos multimedia...");

        $multimediaFiles = Storage::disk('public')->files('multimedia');
        $usedMultimediaFiles = Multimedia::whereNotNull('url')
            ->pluck('url')
            ->map(function($url) {
                return basename($url);
            })
            ->toArray();

        $deleted = 0;
        $size = 0;

        foreach ($multimediaFiles as $file) {
            $filename = basename($file);
            $filePath = Storage::disk('public')->path($file);
            $fileTime = filemtime($filePath);

            if (!in_array($filename, $usedMultimediaFiles) && $fileTime < $cutoffDate->timestamp) {
                $fileSize = Storage::disk('public')->size($file);
                
                if (!$dryRun) {
                    Storage::disk('public')->delete($file);
                }
                
                $deleted++;
                $size += $fileSize;
                
                $this->line("   🗑️  {$filename} (" . $this->formatBytes($fileSize) . ")");
            }
        }

        $totalDeleted += $deleted;
        $totalSize += $size;

        $this->info("   ✅ {$deleted} archivos multimedia procesados");
    }

    /**
     * Limpiar archivos temporales
     */
    private function cleanupTempFiles($cutoffDate, $dryRun, &$totalDeleted, &$totalSize)
    {
        $this->info("\n🗂️  Limpiando archivos temporales...");

        $allFiles = Storage::disk('public')->allFiles();
        $deleted = 0;
        $size = 0;

        foreach ($allFiles as $file) {
            $filename = basename($file);
            $filePath = Storage::disk('public')->path($file);
            $fileTime = filemtime($filePath);

            // Eliminar archivos temporales y de prueba
            if (($filename === 'test.txt' || 
                 str_starts_with($filename, 'temp_') || 
                 str_starts_with($filename, 'tmp_')) && 
                $fileTime < $cutoffDate->timestamp) {
                
                $fileSize = Storage::disk('public')->size($file);
                
                if (!$dryRun) {
                    Storage::disk('public')->delete($file);
                }
                
                $deleted++;
                $size += $fileSize;
                
                $this->line("   🗑️  {$filename} (" . $this->formatBytes($fileSize) . ")");
            }
        }

        $totalDeleted += $deleted;
        $totalSize += $size;

        $this->info("   ✅ {$deleted} archivos temporales procesados");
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