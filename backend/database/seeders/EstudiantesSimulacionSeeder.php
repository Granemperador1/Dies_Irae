<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class EstudiantesSimulacionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $estudiantes = [
            // Estudiantes de Tecnología
            ['name' => 'Carlos Rodríguez', 'email' => 'carlos.rodriguez@email.com'],
            ['name' => 'Laura Fernández', 'email' => 'laura.fernandez@email.com'],
            ['name' => 'Miguel Torres', 'email' => 'miguel.torres@email.com'],
            ['name' => 'Sofía Jiménez', 'email' => 'sofia.jimenez@email.com'],
            ['name' => 'Diego Morales', 'email' => 'diego.morales@email.com'],
            ['name' => 'Valentina Castro', 'email' => 'valentina.castro@email.com'],
            ['name' => 'Andrés Silva', 'email' => 'andres.silva@email.com'],
            ['name' => 'Camila Herrera', 'email' => 'camila.herrera@email.com'],
            ['name' => 'Javier Rojas', 'email' => 'javier.rojas@email.com'],
            ['name' => 'Isabella Mendoza', 'email' => 'isabella.mendoza@email.com'],
            
            // Estudiantes de Negocios
            ['name' => 'Roberto Vargas', 'email' => 'roberto.vargas@email.com'],
            ['name' => 'Daniela Paredes', 'email' => 'daniela.paredes@email.com'],
            ['name' => 'Felipe Cárdenas', 'email' => 'felipe.cardenas@email.com'],
            ['name' => 'Gabriela Soto', 'email' => 'gabriela.soto@email.com'],
            ['name' => 'Alejandro Ruiz', 'email' => 'alejandro.ruiz@email.com'],
            ['name' => 'Natalia Vega', 'email' => 'natalia.vega@email.com'],
            ['name' => 'Ricardo Moreno', 'email' => 'ricardo.moreno@email.com'],
            ['name' => 'Carolina Díaz', 'email' => 'carolina.diaz@email.com'],
            ['name' => 'Hugo González', 'email' => 'hugo.gonzalez@email.com'],
            ['name' => 'Patricia López', 'email' => 'patricia.lopez@email.com'],
            
            // Estudiantes de Arte y Creatividad
            ['name' => 'Fernando Ortiz', 'email' => 'fernando.ortiz@email.com'],
            ['name' => 'Lucía Ramírez', 'email' => 'lucia.ramirez@email.com'],
            ['name' => 'Oscar Martínez', 'email' => 'oscar.martinez@email.com'],
            ['name' => 'Elena Sánchez', 'email' => 'elena.sanchez@email.com'],
            ['name' => 'Gustavo Pérez', 'email' => 'gustavo.perez@email.com'],
            ['name' => 'Adriana Torres', 'email' => 'adriana.torres@email.com'],
            ['name' => 'Manuel Flores', 'email' => 'manuel.flores@email.com'],
            ['name' => 'Rosa Espinoza', 'email' => 'rosa.espinoza@email.com'],
            ['name' => 'Eduardo Salazar', 'email' => 'eduardo.salazar@email.com'],
            ['name' => 'Carmen Reyes', 'email' => 'carmen.reyes@email.com'],
            
            // Estudiantes de Idiomas
            ['name' => 'Antonio Mendoza', 'email' => 'antonio.mendoza@email.com'],
            ['name' => 'Beatriz Cruz', 'email' => 'beatriz.cruz@email.com'],
            ['name' => 'Francisco Ortega', 'email' => 'francisco.ortega@email.com'],
            ['name' => 'Diana Morales', 'email' => 'diana.morales@email.com'],
            ['name' => 'Luis Valdez', 'email' => 'luis.valdez@email.com'],
            ['name' => 'Monica Acosta', 'email' => 'monica.acosta@email.com'],
            ['name' => 'Rafael Guzmán', 'email' => 'rafael.guzman@email.com'],
            ['name' => 'Teresa Ríos', 'email' => 'teresa.rios@email.com'],
            ['name' => 'Alberto Méndez', 'email' => 'alberto.mendez@email.com'],
            ['name' => 'Verónica Luna', 'email' => 'veronica.luna@email.com'],
            
            // Estudiantes de Matemáticas
            ['name' => 'Jorge Navarro', 'email' => 'jorge.navarro@email.com'],
            ['name' => 'Claudia Romero', 'email' => 'claudia.romero@email.com'],
            ['name' => 'Héctor Delgado', 'email' => 'hector.delgado@email.com'],
            ['name' => 'Silvia Molina', 'email' => 'silvia.molina@email.com'],
            ['name' => 'Raúl Guerrero', 'email' => 'raul.guerrero@email.com'],
            ['name' => 'Norma Castillo', 'email' => 'norma.castillo@email.com'],
            ['name' => 'Arturo Vega', 'email' => 'arturo.vega@email.com'],
            ['name' => 'Lourdes Ponce', 'email' => 'lourdes.ponce@email.com'],
            ['name' => 'Mario Sandoval', 'email' => 'mario.sandoval@email.com'],
            ['name' => 'Yolanda Fuentes', 'email' => 'yolanda.fuentes@email.com']
        ];

        foreach ($estudiantes as $estudianteData) {
            if (!User::where('email', $estudianteData['email'])->exists()) {
                $user = User::create([
                    'name' => $estudianteData['name'],
                    'email' => $estudianteData['email'],
                    'password' => Hash::make('password123'),
                ]);
                $user->assignRole('estudiante');
            }
        }

        $this->command->info('50 estudiantes adicionales creados exitosamente!');
    }
} 