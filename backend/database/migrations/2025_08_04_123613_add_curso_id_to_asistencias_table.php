<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('asistencias', function (Blueprint $table) {
            // Agregar curso_id
            $table->foreignId('curso_id')->nullable()->constrained('cursos')->onDelete('cascade');
            
            // Cambiar registrado_por a registrador_id para consistencia
            $table->renameColumn('registrado_por', 'registrador_id');
            
            // Actualizar el enum de estado para que coincida con nuestro frontend
            $table->enum('estado', ['presente', 'ausente', 'tardanza', 'justificado'])->default('ausente')->change();
            
            // Agregar índice para curso_id
            $table->index(['curso_id', 'fecha']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('asistencias', function (Blueprint $table) {
            $table->dropForeign(['curso_id']);
            $table->dropColumn('curso_id');
            $table->renameColumn('registrador_id', 'registrado_por');
            $table->dropIndex(['curso_id', 'fecha']);
        });
    }
};
