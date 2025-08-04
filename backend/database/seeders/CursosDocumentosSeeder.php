<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Curso;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CursosDocumentosSeeder extends Seeder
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

        // Cursos basados en los documentos
        $cursos = [
            [
                'titulo' => 'Álgebra Fundamental',
                'descripcion' => 'Curso completo de álgebra que cubre ecuaciones lineales, funciones cuadráticas, sistemas de ecuaciones y aplicaciones prácticas. Aprende a resolver problemas matemáticos complejos y desarrollar habilidades de pensamiento lógico.',
                'duracion' => 80,
                'nivel' => 'intermedio',
                'precio' => 320.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'ALGEBRA101'
            ],
            [
                'titulo' => 'Programación en C++: Buenas Prácticas',
                'descripcion' => 'Domina C++ desde los fundamentos hasta las mejores prácticas de programación. Aprende sintaxis, control de flujo, manejo de errores y desarrollo de aplicaciones robustas y eficientes.',
                'duracion' => 100,
                'nivel' => 'avanzado',
                'precio' => 450.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'CPP201'
            ],
            [
                'titulo' => 'Lógica Matemática y Razonamiento',
                'descripcion' => 'Desarrolla habilidades de pensamiento lógico y razonamiento matemático. Aprende silogismos, negaciones, pruebas de validez y técnicas para resolver problemas complejos de manera sistemática.',
                'duracion' => 60,
                'nivel' => 'principiante',
                'precio' => 280.00,
                'estado' => 'activo',
                'instructor_id' => $profesores->random()->id,
                'imagen_url' => 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800',
                'tipo' => 'pago',
                'codigo_invitacion' => 'LOGICA101'
            ]
        ];

        foreach ($cursos as $cursoData) {
            // Verificar si el curso ya existe para evitar duplicados
            if (!Curso::where('titulo', $cursoData['titulo'])->exists()) {
                Curso::create($cursoData);
            }
        }

        $this->command->info('Cursos basados en documentos creados exitosamente!');
    }
} 