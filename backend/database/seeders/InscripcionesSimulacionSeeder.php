<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Curso;
use App\Models\Inscripcion;
use App\Models\EntregaTarea;
use App\Models\Tarea;
use Carbon\Carbon;

class InscripcionesSimulacionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $estudiantes = User::role('estudiante')->get();
        $cursos = Curso::all();
        
        // Simular inscripciones con diferentes patrones
        foreach ($estudiantes as $estudiante) {
            // Cada estudiante se inscribe en 2-5 cursos aleatorios
            $cursosAleatorios = $cursos->random(rand(2, 5));
            
            foreach ($cursosAleatorios as $curso) {
                // Verificar si ya está inscrito
                if (!Inscripcion::where('user_id', $estudiante->id)
                    ->where('curso_id', $curso->id)->exists()) {
                    
                    // Simular diferentes estados de progreso
                    $progreso = rand(0, 100);
                    $estado = $progreso == 0 ? 'activo' : ($progreso == 100 ? 'completado' : 'en_progreso');
                    
                    $inscripcion = Inscripcion::create([
                        'user_id' => $estudiante->id,
                        'curso_id' => $curso->id,
                        'estado' => $estado,
                        'fecha_inscripcion' => Carbon::now()->subDays(rand(1, 30)),
                        'progreso' => $progreso
                    ]);
                    
                    // Simular entregas de tareas para esta inscripción
                    $this->simularEntregasTareas($estudiante, $curso, $progreso);
                }
            }
        }

        $this->command->info('Inscripciones simuladas creadas exitosamente!');
    }

    private function simularEntregasTareas($estudiante, $curso, $progreso)
    {
        $tareas = $curso->tareas;
        
        foreach ($tareas as $tarea) {
            // Simular si el estudiante entregó la tarea basado en el progreso
            $probabilidadEntrega = $progreso / 100;
            $entregado = rand(1, 100) <= ($probabilidadEntrega * 100);
            
            if ($entregado) {
                // Simular calificación
                $calificacion = rand(60, 100); // Calificaciones entre 60-100
                $fechaEntrega = Carbon::now()->subDays(rand(1, 7));
                
                EntregaTarea::create([
                    'tarea_id' => $tarea->id,
                    'estudiante_id' => $estudiante->id,
                    'archivo_url' => 'https://ejemplo.com/archivo_' . rand(1, 1000) . '.pdf',
                    'comentarios' => $this->generarComentarioAleatorio(),
                    'calificacion' => $calificacion,
                    'comentarios_profesor' => $this->generarComentarioProfesor($calificacion),
                    'fecha_entrega' => $fechaEntrega,
                    'estado' => 'entregada'
                ]);
            }
        }
    }

    private function generarComentarioAleatorio()
    {
        $comentarios = [
            'Tarea completada según las instrucciones.',
            'He realizado el ejercicio con los conocimientos aprendidos.',
            'Trabajo entregado después de revisar el material del curso.',
            'Ejercicio completado aplicando las técnicas estudiadas.',
            'Tarea finalizada con las mejores prácticas aprendidas.',
            'He aplicado los conceptos vistos en clase.',
            'Trabajo realizado siguiendo las pautas del curso.',
            'Ejercicio completado con dedicación y esfuerzo.',
            'Tarea entregada después de una revisión exhaustiva.',
            'He utilizado las herramientas y métodos enseñados.'
        ];
        
        return $comentarios[array_rand($comentarios)];
    }

    private function generarComentarioProfesor($calificacion)
    {
        if ($calificacion >= 90) {
            return 'Excelente trabajo. Muy bien aplicados los conceptos.';
        } elseif ($calificacion >= 80) {
            return 'Buen trabajo. Algunos detalles pueden mejorarse.';
        } elseif ($calificacion >= 70) {
            return 'Trabajo aceptable. Revisar algunos conceptos.';
        } else {
            return 'Necesita mejorar. Revisar el material del curso.';
        }
    }
} 