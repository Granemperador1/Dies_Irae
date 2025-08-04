<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Mensaje;
use Carbon\Carbon;

class MensajesSimulacionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $estudiantes = User::role('estudiante')->get();
        $profesores = User::role('profesor')->get();
        
        // Simular mensajes entre estudiantes y profesores
        foreach ($estudiantes as $estudiante) {
            // Cada estudiante envía 1-3 mensajes a profesores aleatorios
            $profesoresAleatorios = $profesores->random(rand(1, 3));
            
            foreach ($profesoresAleatorios as $profesor) {
                $this->crearConversacion($estudiante, $profesor);
            }
        }

        $this->command->info('Mensajes simulados creados exitosamente!');
    }

    private function crearConversacion($estudiante, $profesor)
    {
        $mensajes = [
            // Mensaje del estudiante
            [
                'remitente_id' => $estudiante->id,
                'destinatario_id' => $profesor->id,
                'asunto' => $this->generarAsuntoEstudiante(),
                'contenido' => $this->generarMensajeEstudiante(),
                'fecha_envio' => Carbon::now()->subDays(rand(1, 15)),
                'estado' => 'leido'
            ],
            // Respuesta del profesor
            [
                'remitente_id' => $profesor->id,
                'destinatario_id' => $estudiante->id,
                'asunto' => 'Re: ' . $this->generarAsuntoEstudiante(),
                'contenido' => $this->generarRespuestaProfesor(),
                'fecha_envio' => Carbon::now()->subDays(rand(1, 10)),
                'estado' => rand(0, 1) == 1 ? 'leido' : 'enviado'
            ]
        ];

        foreach ($mensajes as $mensajeData) {
            Mensaje::create($mensajeData);
        }
    }

    private function generarAsuntoEstudiante()
    {
        $asuntos = [
            'Consulta sobre la tarea del módulo 2',
            'Duda sobre el ejercicio de práctica',
            'Problema con la entrega de la actividad',
            'Pregunta sobre el contenido de la lección',
            'Solicitud de aclaración sobre el proyecto',
            'Consulta sobre la fecha de entrega',
            'Duda sobre la calificación recibida',
            'Pregunta sobre el material adicional',
            'Consulta sobre el siguiente tema',
            'Solicitud de retroalimentación'
        ];
        
        return $asuntos[array_rand($asuntos)];
    }

    private function generarMensajeEstudiante()
    {
        $mensajes = [
            'Hola profesor, tengo una duda sobre la tarea que dejó. ¿Podría aclararme algunos puntos?',
            'Buenos días, he revisado el material pero tengo algunas preguntas sobre el ejercicio. ¿Podría ayudarme?',
            'Hola, he intentado resolver la actividad pero no estoy seguro si lo estoy haciendo bien. ¿Podría revisar mi trabajo?',
            'Profesor, tengo una consulta sobre la fecha de entrega. ¿Es posible una extensión?',
            'Hola, me gustaría saber más sobre el proyecto final. ¿Podría darme más detalles?',
            'Buenos días, tengo dudas sobre la calificación que recibí. ¿Podría explicarme los criterios?',
            'Hola profesor, ¿podría recomendarme material adicional para profundizar en el tema?',
            'Tengo una pregunta sobre el siguiente módulo. ¿Qué temas vamos a ver?',
            'Hola, ¿podría darme retroalimentación sobre mi última entrega?',
            'Buenos días, tengo problemas para acceder al material. ¿Podría ayudarme?'
        ];
        
        return $mensajes[array_rand($mensajes)];
    }

    private function generarRespuestaProfesor()
    {
        $respuestas = [
            'Hola, gracias por tu consulta. Te explico los puntos que mencionas...',
            'Excelente pregunta. Te aclaro los conceptos que necesitas...',
            'Perfecto, veo que has estado trabajando bien. Te doy algunas sugerencias...',
            'Entiendo tu duda. Te explico paso a paso cómo resolverlo...',
            'Gracias por tu interés. Te proporciono más información sobre el tema...',
            'Hola, veo que tienes buenas preguntas. Te ayudo con eso...',
            'Perfecto, es una excelente consulta. Te explico los detalles...',
            'Gracias por contactarme. Te aclaro todos los puntos que mencionas...',
            'Hola, veo que has estado estudiando bien. Te doy algunas recomendaciones...',
            'Excelente, es una pregunta muy pertinente. Te explico todo lo que necesitas saber...'
        ];
        
        return $respuestas[array_rand($respuestas)];
    }
} 