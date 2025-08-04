<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Curso;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CursosAdicionalesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Obtener profesores existentes
        $profesores = User::role('profesor')->get();
        
        if ($profesores->isEmpty()) {
            $this->command->error('No hay profesores disponibles. Ejecuta UserSeeder primero.');
            return;
        }

        // Cursos adicionales variados
        $cursos = [
            [
                'titulo' => 'Diseño UX/UI Avanzado',
                'descripcion' => 'Aprende a crear experiencias de usuario excepcionales y interfaces intuitivas. Domina Figma, Adobe XD y las mejores prácticas de diseño centrado en el usuario.',
                'duracion' => 75,
                'nivel' => 'avanzado',
                'precio' => 450.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'UXUI301'
            ],
            [
                'titulo' => 'Python para Ciencia de Datos',
                'descripcion' => 'Curso completo de Python enfocado en análisis de datos, visualización y estadística. Incluye pandas, numpy, matplotlib y scikit-learn.',
                'duracion' => 90,
                'nivel' => 'intermedio',
                'precio' => 350.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'PYTHON201'
            ],
            [
                'titulo' => 'Marketing Digital para Emprendedores',
                'descripcion' => 'Estrategias prácticas de marketing digital para hacer crecer tu negocio. SEO, redes sociales, email marketing y publicidad online.',
                'duracion' => 60,
                'nivel' => 'principiante',
                'precio' => 250.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'MARKETING101'
            ],
            [
                'titulo' => 'Desarrollo Backend con Node.js',
                'descripcion' => 'Construye APIs robustas y escalables con Node.js, Express y MongoDB. Aprende autenticación, autorización y despliegue en producción.',
                'duracion' => 85,
                'nivel' => 'intermedio',
                'precio' => 400.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'NODE201'
            ],
            [
                'titulo' => 'Fotografía Digital Profesional',
                'descripcion' => 'Domina la fotografía digital desde los fundamentos hasta técnicas avanzadas. Composición, iluminación, edición en Lightroom y Photoshop.',
                'duracion' => 70,
                'nivel' => 'principiante',
                'precio' => 300.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'FOTO101'
            ],
            [
                'titulo' => 'Blockchain y Criptomonedas',
                'descripcion' => 'Introducción al mundo blockchain, smart contracts y desarrollo de aplicaciones descentralizadas (DApps) con Solidity.',
                'duracion' => 65,
                'nivel' => 'avanzado',
                'precio' => 500.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'BLOCKCHAIN301'
            ],
            [
                'titulo' => 'Inglés para Negocios',
                'descripcion' => 'Mejora tu inglés profesional para reuniones, presentaciones y comunicación empresarial internacional.',
                'duracion' => 50,
                'nivel' => 'intermedio',
                'precio' => 200.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'ENGLISH101'
            ],
            [
                'titulo' => 'Gestión de Proyectos Ágiles',
                'descripcion' => 'Aprende metodologías ágiles como Scrum y Kanban. Herramientas prácticas para gestión de equipos y proyectos.',
                'duracion' => 45,
                'nivel' => 'intermedio',
                'precio' => 280.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'AGILE101'
            ],
            [
                'titulo' => 'Cocina Internacional',
                'descripcion' => 'Explora las cocinas del mundo: italiana, japonesa, mexicana, francesa y más. Técnicas culinarias y recetas auténticas.',
                'duracion' => 40,
                'nivel' => 'principiante',
                'precio' => 180.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'COCINA101'
            ],
            [
                'titulo' => 'Yoga y Meditación',
                'descripcion' => 'Descubre el poder del yoga y la meditación para reducir el estrés y mejorar tu bienestar físico y mental.',
                'duracion' => 35,
                'nivel' => 'principiante',
                'precio' => 0.00, // Curso gratuito
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
                'tipo' => 'gratis',
                'codigo_invitacion' => 'YOGA101'
            ]
        ];

        foreach ($cursos as $cursoData) {
            // Verificar si el curso ya existe para evitar duplicados
            if (!Curso::where('titulo', $cursoData['titulo'])->exists()) {
                Curso::create($cursoData);
            }
        }

        $this->command->info('Cursos adicionales creados exitosamente!');
    }
} 