<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tarea;
use App\Models\Curso;
use Carbon\Carbon;

class TareasCursosEspecialesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $fechaActual = Carbon::now();
        $fechaEntrega1 = $fechaActual->copy()->addDays(7);
        $fechaEntrega2 = $fechaActual->copy()->addDays(14);

        // Tareas para cada curso especializado
        $tareasPorCurso = [
            'Desarrollo Web Full Stack con React y Node.js' => [
                [
                    'titulo' => 'Configuración del entorno de desarrollo',
                    'descripcion' => 'Instala y configura Node.js, React, y MongoDB. Crea tu primer proyecto full stack con Express y React. Documenta el proceso con capturas de pantalla.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo Web Full Stack con React y Node.js'),
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Aplicación web completa',
                    'descripcion' => 'Desarrolla una aplicación web completa con React frontend, Node.js backend y MongoDB. Debe incluir autenticación, CRUD operations y despliegue.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo Web Full Stack con React y Node.js'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Inteligencia Artificial y Machine Learning Avanzado' => [
                [
                    'titulo' => 'Implementación de redes neuronales',
                    'descripcion' => 'Implementa una red neuronal desde cero usando Python. Incluye forward propagation, backpropagation y optimización. Documenta el proceso matemático.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Inteligencia Artificial y Machine Learning Avanzado'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ],
                [
                    'titulo' => 'Proyecto de visión por computadora',
                    'descripcion' => 'Desarrolla un sistema de reconocimiento de imágenes usando CNN. Implementa detección de objetos y clasificación de imágenes con alta precisión.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Inteligencia Artificial y Machine Learning Avanzado'),
                    'estado' => 'activa',
                    'puntos_maximos' => 40
                ]
            ],
            'Ciberseguridad y Hacking Ético' => [
                [
                    'titulo' => 'Análisis de vulnerabilidades',
                    'descripcion' => 'Realiza un análisis completo de vulnerabilidades en un sistema web. Identifica OWASP Top 10 y documenta métodos de mitigación.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Ciberseguridad y Hacking Ético'),
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ],
                [
                    'titulo' => 'Penetration testing completo',
                    'descripcion' => 'Ejecuta un penetration test completo en un entorno controlado. Incluye reconnaissance, explotación y reporte profesional.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Ciberseguridad y Hacking Ético'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Desarrollo de Videojuegos con Unity' => [
                [
                    'titulo' => 'Prototipo de juego 2D',
                    'descripcion' => 'Crea un prototipo completo de juego 2D en Unity. Incluye movimiento del jugador, enemigos, sistema de puntuación y efectos de sonido.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Videojuegos con Unity'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ],
                [
                    'titulo' => 'Juego 3D con física avanzada',
                    'descripcion' => 'Desarrolla un juego 3D con física realista, iluminación dinámica y efectos de partículas. Implementa sistema de guardado y menús.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Videojuegos con Unity'),
                    'estado' => 'activa',
                    'puntos_maximos' => 40
                ]
            ],
            'Data Science y Análisis de Datos' => [
                [
                    'titulo' => 'Análisis exploratorio de datos',
                    'descripcion' => 'Realiza un análisis exploratorio completo de un dataset real. Incluye limpieza de datos, visualizaciones y estadísticas descriptivas.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Data Science y Análisis de Datos'),
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ],
                [
                    'titulo' => 'Modelo predictivo avanzado',
                    'descripcion' => 'Desarrolla un modelo predictivo usando ensemble methods. Evalúa el rendimiento con métricas apropiadas y presenta insights de negocio.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'presentacion',
                    'curso_id' => $this->getCursoId('Data Science y Análisis de Datos'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Desarrollo de Apps Móviles Nativas' => [
                [
                    'titulo' => 'App nativa para iOS',
                    'descripcion' => 'Desarrolla una aplicación nativa para iOS usando Swift. Incluye UI/UX nativa, Core Data y integración con APIs.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Apps Móviles Nativas'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ],
                [
                    'titulo' => 'App nativa para Android',
                    'descripcion' => 'Crea una aplicación nativa para Android usando Kotlin. Implementa Material Design, Room Database y notificaciones push.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Apps Móviles Nativas'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ]
            ],
            'Cloud Computing y DevOps' => [
                [
                    'titulo' => 'Infraestructura como código',
                    'descripcion' => 'Implementa infraestructura como código usando Terraform. Despliega una aplicación en AWS con auto-scaling y load balancing.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Cloud Computing y DevOps'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ],
                [
                    'titulo' => 'Pipeline CI/CD completo',
                    'descripcion' => 'Crea un pipeline CI/CD completo con Jenkins o GitHub Actions. Incluye testing automatizado, building y deployment.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Cloud Computing y DevOps'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Diseño de Experiencia de Usuario (UX/UI)' => [
                [
                    'titulo' => 'Investigación de usuarios',
                    'descripcion' => 'Realiza una investigación completa de usuarios para una aplicación. Incluye entrevistas, surveys y análisis de comportamiento.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Diseño de Experiencia de Usuario (UX/UI)'),
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ],
                [
                    'titulo' => 'Prototipo interactivo completo',
                    'descripcion' => 'Crea un prototipo interactivo completo en Figma. Incluye todas las pantallas, flujos de usuario y micro-interacciones.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'enlace',
                    'curso_id' => $this->getCursoId('Diseño de Experiencia de Usuario (UX/UI)'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Programación en Python Avanzado' => [
                [
                    'titulo' => 'API REST con Django',
                    'descripcion' => 'Desarrolla una API REST completa con Django REST Framework. Incluye autenticación, serializers y documentación con Swagger.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Programación en Python Avanzado'),
                    'estado' => 'activa',
                    'puntos_maximos' => 30
                ],
                [
                    'titulo' => 'Aplicación web con Flask',
                    'descripcion' => 'Crea una aplicación web completa con Flask. Implementa autenticación, base de datos SQLAlchemy y despliegue en producción.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Programación en Python Avanzado'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ]
            ],
            'Desarrollo de Software Empresarial' => [
                [
                    'titulo' => 'Arquitectura de microservicios',
                    'descripcion' => 'Diseña e implementa una arquitectura de microservicios. Incluye API Gateway, service discovery y comunicación entre servicios.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Software Empresarial'),
                    'estado' => 'activa',
                    'puntos_maximos' => 35
                ],
                [
                    'titulo' => 'Sistema empresarial completo',
                    'descripcion' => 'Desarrolla un sistema empresarial completo con patrones de diseño, testing automatizado y metodologías ágiles.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $this->getCursoId('Desarrollo de Software Empresarial'),
                    'estado' => 'activa',
                    'puntos_maximos' => 40
                ]
            ]
        ];

        foreach ($tareasPorCurso as $tituloCurso => $tareas) {
            $curso = Curso::where('titulo', $tituloCurso)->first();
            if ($curso) {
                foreach ($tareas as $tareaData) {
                    $tareaData['curso_id'] = $curso->id;
                    Tarea::create($tareaData);
                }
            }
        }

        $this->command->info('Tareas para cursos especializados creadas exitosamente!');
    }

    private function getCursoId($titulo)
    {
        $curso = Curso::where('titulo', $titulo)->first();
        return $curso ? $curso->id : null;
    }
} 