<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Asistencia extends Model
{
    protected $fillable = [
        'estudiante_id',
        'curso_id',
        'fecha',
        'estado',
        'observaciones',
        'registrador_id'
    ];

    protected $casts = [
        'fecha' => 'date',
    ];

    /**
     * Relación con el estudiante
     */
    public function estudiante(): BelongsTo
    {
        return $this->belongsTo(User::class, 'estudiante_id');
    }

    /**
     * Relación con el curso
     */
    public function curso(): BelongsTo
    {
        return $this->belongsTo(Curso::class, 'curso_id');
    }

    /**
     * Relación con el registrador (usuario que registró la asistencia)
     */
    public function registrador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'registrador_id');
    }
}
