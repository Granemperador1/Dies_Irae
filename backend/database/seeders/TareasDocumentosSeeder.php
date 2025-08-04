<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tarea;
use App\Models\Curso;
use Carbon\Carbon;

class TareasDocumentosSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $fechaActual = Carbon::now();
        $fechaEntrega1 = $fechaActual->copy()->addDays(7);
        $fechaEntrega2 = $fechaActual->copy()->addDays(14);

        // Tareas para Álgebra Fundamental
        $cursoAlgebra = Curso::where('titulo', 'Álgebra Fundamental')->first();
        if ($cursoAlgebra) {
            $tareasAlgebra = [
                [
                    'titulo' => 'Resolución de Ecuaciones Lineales',
                    'descripcion' => 'Resuelve un conjunto de 10 ecuaciones lineales usando los métodos aprendidos. Incluye ecuaciones en forma pendiente-intersección y forma estándar. Documenta tu proceso de resolución paso a paso.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $cursoAlgebra->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Análisis de Funciones Cuadráticas',
                    'descripcion' => 'Analiza y grafica 5 funciones cuadráticas diferentes. Para cada función, encuentra el vértice, las raíces, el eje de simetría y el discriminante. Presenta tus resultados con gráficas y explicaciones.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'presentacion',
                    'curso_id' => $cursoAlgebra->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ];

            foreach ($tareasAlgebra as $tareaData) {
                Tarea::create($tareaData);
            }
        }

        // Tareas para Programación en C++
        $cursoCpp = Curso::where('titulo', 'Programación en C++: Buenas Prácticas')->first();
        if ($cursoCpp) {
            $tareasCpp = [
                [
                    'titulo' => 'Configuración del Entorno de Desarrollo',
                    'descripcion' => 'Instala y configura un IDE para C++ (Code::Blocks, Visual Studio o CLion). Crea tu primer programa "Hola Mundo" y documenta el proceso con capturas de pantalla. Incluye la configuración del compilador.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $cursoCpp->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Aplicación con Buenas Prácticas',
                    'descripcion' => 'Desarrolla una aplicación en C++ que demuestre buenas prácticas de programación. Incluye: nombres descriptivos, comentarios apropiados, manejo de errores con excepciones y documentación del código.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $cursoCpp->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ]
            ];

            foreach ($tareasCpp as $tareaData) {
                Tarea::create($tareaData);
            }
        }

        // Tareas para Lógica Matemática
        $cursoLogica = Curso::where('titulo', 'Lógica Matemática y Razonamiento')->first();
        if ($cursoLogica) {
            $tareasLogica = [
                [
                    'titulo' => 'Análisis de Silogismos',
                    'descripcion' => 'Analiza 10 silogismos diferentes identificando premisas mayor y menor, y evaluando la validez de las conclusiones. Clasifica cada silogismo por tipo (categórico, hipotético, disyuntivo) y explica tu razonamiento.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $cursoLogica->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Pruebas de Validez Lógica',
                    'descripcion' => 'Desarrolla 5 argumentos lógicos complejos y aplica diferentes métodos de prueba de validez (Modus Ponens, Modus Tollens, Silogismo Hipotético). Demuestra la validez o invalidez de cada argumento.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $cursoLogica->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ];

            foreach ($tareasLogica as $tareaData) {
                Tarea::create($tareaData);
            }
        }

        $this->command->info('Tareas para cursos basados en documentos creadas exitosamente!');
    }
} 