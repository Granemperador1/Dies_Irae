<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Tarea;
use App\Models\Curso;
use Carbon\Carbon;

class TareasSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cursos = Curso::all();
        
        foreach ($cursos as $curso) {
            // Crear 2 tareas por curso
            $tareas = $this->getTareasForCurso($curso);
            
            foreach ($tareas as $tareaData) {
                Tarea::create($tareaData);
            }
        }

        $this->command->info('Tareas creadas exitosamente para todos los cursos!');
    }

    private function getTareasForCurso($curso)
    {
        $fechaActual = Carbon::now();
        $fechaEntrega1 = $fechaActual->copy()->addDays(7);
        $fechaEntrega2 = $fechaActual->copy()->addDays(14);

        $tareasPorCurso = [
            'Introducción a la Programación Web' => [
                [
                    'titulo' => 'Crear tu primera página web',
                    'descripcion' => 'Desarrolla una página web personal usando HTML y CSS. Debe incluir: encabezado, navegación, contenido principal y pie de página. Sube el código en un archivo ZIP.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Proyecto JavaScript interactivo',
                    'descripcion' => 'Crea una aplicación web interactiva usando JavaScript. Puede ser una calculadora, un juego simple o una aplicación de lista de tareas. Incluye comentarios en el código.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ]
            ],
            'Desarrollo de Aplicaciones Móviles con React Native' => [
                [
                    'titulo' => 'Configuración del entorno de desarrollo',
                    'descripcion' => 'Instala y configura React Native en tu máquina. Crea tu primera aplicación "Hola Mundo" y documenta el proceso con capturas de pantalla.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 10
                ],
                [
                    'titulo' => 'App de lista de tareas',
                    'descripcion' => 'Desarrolla una aplicación móvil completa de lista de tareas con React Native. Debe incluir: agregar, eliminar y marcar tareas como completadas.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ],
            'Machine Learning para Principiantes' => [
                [
                    'titulo' => 'Análisis exploratorio de datos',
                    'descripcion' => 'Realiza un análisis exploratorio de un dataset de tu elección. Incluye visualizaciones, estadísticas descriptivas y conclusiones en un notebook de Jupyter.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Modelo de clasificación',
                    'descripcion' => 'Entrena un modelo de clasificación usando scikit-learn. Evalúa su rendimiento con métricas apropiadas y presenta tus resultados en una presentación.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'presentacion',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ]
            ],
            'Diseño UX/UI Avanzado' => [
                [
                    'titulo' => 'Análisis de usabilidad',
                    'descripcion' => 'Realiza un análisis de usabilidad de una aplicación web o móvil existente. Identifica problemas de UX y propón mejoras con wireframes.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 18
                ],
                [
                    'titulo' => 'Prototipo interactivo',
                    'descripcion' => 'Crea un prototipo interactivo completo en Figma para una aplicación de tu elección. Incluye todas las pantallas principales y flujos de usuario.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'enlace',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ],
            'Python para Ciencia de Datos' => [
                [
                    'titulo' => 'Manipulación de datos con pandas',
                    'descripcion' => 'Trabaja con un dataset real usando pandas. Realiza limpieza de datos, transformaciones y análisis básico. Documenta tu proceso en un notebook.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Visualización de datos',
                    'descripcion' => 'Crea visualizaciones avanzadas usando matplotlib y seaborn. Presenta insights interesantes de un dataset y comparte tu código.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ]
            ],
            'Marketing Digital para Emprendedores' => [
                [
                    'titulo' => 'Plan de marketing digital',
                    'descripcion' => 'Desarrolla un plan de marketing digital completo para un negocio ficticio. Incluye estrategias de SEO, redes sociales y publicidad online.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Campaña en redes sociales',
                    'descripcion' => 'Crea una campaña completa para redes sociales con contenido para una semana. Incluye copy, imágenes y métricas de seguimiento.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'presentacion',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 18
                ]
            ],
            'Desarrollo Backend con Node.js' => [
                [
                    'titulo' => 'API REST básica',
                    'descripcion' => 'Desarrolla una API REST con Node.js y Express. Debe incluir operaciones CRUD para un recurso y documentación con Swagger.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Sistema de autenticación',
                    'descripcion' => 'Implementa un sistema completo de autenticación con JWT. Incluye registro, login, middleware de protección y renovación de tokens.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ],
            'Fotografía Digital Profesional' => [
                [
                    'titulo' => 'Serie fotográfica temática',
                    'descripcion' => 'Realiza una serie de 10 fotografías sobre un tema específico. Aplica técnicas de composición y edición aprendidas en el curso.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ],
                [
                    'titulo' => 'Portfolio fotográfico',
                    'descripcion' => 'Crea un portfolio digital con tus mejores 20 fotografías. Incluye descripción de cada imagen y técnicas utilizadas.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'enlace',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ],
            'Blockchain y Criptomonedas' => [
                [
                    'titulo' => 'Análisis de criptomonedas',
                    'descripcion' => 'Realiza un análisis técnico y fundamental de una criptomoneda de tu elección. Incluye gráficos, indicadores y conclusiones.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 18
                ],
                [
                    'titulo' => 'Smart contract básico',
                    'descripcion' => 'Desarrolla un smart contract simple en Solidity. Puede ser un token ERC-20 o un contrato de votación. Documenta el código.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 25
                ]
            ],
            'Inglés para Negocios' => [
                [
                    'titulo' => 'Presentación de empresa',
                    'descripcion' => 'Prepara y graba una presentación de 5 minutos sobre una empresa ficticia en inglés. Incluye introducción, productos/servicios y conclusiones.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'video',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Negociación comercial',
                    'descripcion' => 'Simula una negociación comercial en inglés con un compañero. Graba la conversación y analiza el uso de vocabulario empresarial.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'video',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ]
            ],
            'Gestión de Proyectos Ágiles' => [
                [
                    'titulo' => 'Planificación Sprint',
                    'descripcion' => 'Crea un plan de sprint completo para un proyecto ficticio. Incluye backlog, estimaciones, roles del equipo y métricas de seguimiento.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 18
                ],
                [
                    'titulo' => 'Ceremonia de retrospectiva',
                    'descripcion' => 'Conduce una retrospectiva de sprint con tu equipo. Documenta los aprendizajes, acciones de mejora y métricas de velocidad.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'presentacion',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ]
            ],
            'Cocina Internacional' => [
                [
                    'titulo' => 'Receta tradicional',
                    'descripcion' => 'Prepara un plato tradicional de la cocina que elijas. Documenta el proceso con fotos y explica las técnicas utilizadas.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Menú completo',
                    'descripcion' => 'Crea un menú completo de 3 platos de una cocina específica. Incluye entrante, plato principal y postre con sus recetas.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'documento',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 20
                ]
            ],
            'Yoga y Meditación' => [
                [
                    'titulo' => 'Secuencia de yoga',
                    'descripcion' => 'Crea y practica una secuencia de yoga de 30 minutos. Documenta las posturas, respiración y beneficios de cada asana.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega1,
                    'tipo' => 'video',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 15
                ],
                [
                    'titulo' => 'Sesión de meditación',
                    'descripcion' => 'Guía una sesión de meditación de 15 minutos. Incluye técnicas de respiración, visualización y reflexión personal.',
                    'fecha_asignacion' => $fechaActual,
                    'fecha_entrega' => $fechaEntrega2,
                    'tipo' => 'video',
                    'curso_id' => $curso->id,
                    'estado' => 'activa',
                    'puntos_maximos' => 12
                ]
            ]
        ];

        return $tareasPorCurso[$curso->titulo] ?? [
            [
                'titulo' => 'Tarea general del curso',
                'descripcion' => 'Tarea de evaluación general del curso. Consulta con tu instructor para más detalles.',
                'fecha_asignacion' => $fechaActual,
                'fecha_entrega' => $fechaEntrega1,
                'tipo' => 'documento',
                'curso_id' => $curso->id,
                'estado' => 'activa',
                'puntos_maximos' => 10
            ],
            [
                'titulo' => 'Proyecto final',
                'descripcion' => 'Proyecto final del curso. Aplica todos los conocimientos aprendidos durante el curso.',
                'fecha_asignacion' => $fechaActual,
                'fecha_entrega' => $fechaEntrega2,
                'tipo' => 'documento',
                'curso_id' => $curso->id,
                'estado' => 'activa',
                'puntos_maximos' => 20
            ]
        ];
    }
} 