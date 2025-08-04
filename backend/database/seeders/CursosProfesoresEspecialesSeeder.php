<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Curso;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CursosProfesoresEspecialesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $profesores = User::role('profesor')->take(10)->get();
        
        if ($profesores->count() < 10) {
            $this->command->error('No hay suficientes profesores disponibles.');
            return;
        }

        // Cursos especializados para cada profesor
        $cursosEspeciales = [
            [
                'titulo' => 'Desarrollo Web Full Stack con React y Node.js',
                'descripcion' => 'Curso completo de desarrollo web moderno. Aprende React para el frontend, Node.js para el backend, y MongoDB para la base de datos. Construye aplicaciones web completas desde cero.',
                'duracion' => 120,
                'nivel' => 'avanzado',
                'precio' => 550.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[0]->id, // Profesor Ejemplo
                'imagen_url' => 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'FULLSTACK101'
            ],
            [
                'titulo' => 'Inteligencia Artificial y Machine Learning Avanzado',
                'descripcion' => 'Domina las técnicas más avanzadas de IA y ML. Incluye deep learning, redes neuronales, procesamiento de lenguaje natural y visión por computadora.',
                'duracion' => 150,
                'nivel' => 'avanzado',
                'precio' => 650.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[1]->id, // Carlos López
                'imagen_url' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'AI_ML201'
            ],
            [
                'titulo' => 'Ciberseguridad y Hacking Ético',
                'descripcion' => 'Aprende las técnicas de seguridad informática, pentesting, análisis de vulnerabilidades y protección de sistemas. Certificación en seguridad digital.',
                'duracion' => 100,
                'nivel' => 'avanzado',
                'precio' => 600.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[2]->id, // Luis Rodríguez
                'imagen_url' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'CYBERSEC301'
            ],
            [
                'titulo' => 'Desarrollo de Videojuegos con Unity',
                'descripcion' => 'Crea videojuegos profesionales con Unity. Aprende programación en C#, diseño de niveles, física de juegos y publicación en tiendas.',
                'duracion' => 130,
                'nivel' => 'intermedio',
                'precio' => 480.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[3]->id, // Profesor Especial 01
                'imagen_url' => 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'UNITY101'
            ],
            [
                'titulo' => 'Data Science y Análisis de Datos',
                'descripcion' => 'Convierte datos en insights valiosos. Aprende Python, SQL, visualización de datos, estadística y machine learning aplicado.',
                'duracion' => 110,
                'nivel' => 'intermedio',
                'precio' => 520.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[4]->id, // Profesor Especial 02
                'imagen_url' => 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'DATASCIENCE201'
            ],
            [
                'titulo' => 'Desarrollo de Apps Móviles Nativas',
                'descripcion' => 'Crea aplicaciones móviles nativas para iOS y Android. Swift para iOS, Kotlin para Android, y publicación en App Store y Google Play.',
                'duracion' => 140,
                'nivel' => 'avanzado',
                'precio' => 580.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[5]->id, // Profesor Especial 03
                'imagen_url' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'MOBILE_NATIVE301'
            ],
            [
                'titulo' => 'Cloud Computing y DevOps',
                'descripcion' => 'Domina AWS, Azure, Docker, Kubernetes y CI/CD. Aprende a desplegar aplicaciones en la nube y automatizar procesos de desarrollo.',
                'duracion' => 125,
                'nivel' => 'avanzado',
                'precio' => 620.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[6]->id, // Profesor Especial 04
                'imagen_url' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'CLOUD_DEVOPS401'
            ],
            [
                'titulo' => 'Diseño de Experiencia de Usuario (UX/UI)',
                'descripcion' => 'Crea experiencias de usuario excepcionales. Aprende investigación de usuarios, wireframing, prototipado y diseño de interfaces.',
                'duracion' => 95,
                'nivel' => 'intermedio',
                'precio' => 450.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[7]->id, // Profesor Especial 05
                'imagen_url' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'UX_UI201'
            ],
            [
                'titulo' => 'Programación en Python Avanzado',
                'descripcion' => 'Domina Python para aplicaciones web, automatización, análisis de datos y desarrollo de APIs. Frameworks Django y Flask.',
                'duracion' => 105,
                'nivel' => 'avanzado',
                'precio' => 480.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[8]->id, // Profesor Especial 06
                'imagen_url' => 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'PYTHON_ADV301'
            ],
            [
                'titulo' => 'Desarrollo de Software Empresarial',
                'descripcion' => 'Aprende arquitectura de software, patrones de diseño, testing, y metodologías ágiles. Desarrollo de aplicaciones empresariales robustas.',
                'duracion' => 135,
                'nivel' => 'avanzado',
                'precio' => 590.00,
                'estado' => 'activo',
                'instructor_id' => $profesores[9]->id, // Profesor Especial 07
                'imagen_url' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'ENTERPRISE_SOFT401'
            ]
        ];

        foreach ($cursosEspeciales as $cursoData) {
            // Verificar si el curso ya existe para evitar duplicados
            if (!Curso::where('titulo', $cursoData['titulo'])->exists()) {
                Curso::create($cursoData);
            }
        }

        $this->command->info('10 cursos especializados asignados a los primeros 10 profesores!');
    }
} 