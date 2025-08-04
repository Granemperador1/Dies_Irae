<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CursoController;
use App\Http\Controllers\Api\LeccionController;
use App\Http\Controllers\Api\MultimediaController;
use App\Http\Controllers\Api\ContactoPublicoController;
use App\Http\Controllers\Api\FileUploadController;
use App\Http\Controllers\Api\RecursoController;
use App\Models\User;

// Rutas públicas de consulta (sin autenticación)
Route::get('/cursos', [CursoController::class, 'index']);
Route::get('/cursos/{curso}', [CursoController::class, 'show']);
Route::get('/cursos/{curso}/lecciones', [LeccionController::class, 'cursoLecciones']);
Route::get('/cursos/{curso}/multimedia', [MultimediaController::class, 'cursoMultimedia']);

// Ruta pública para listar profesores (para asesorías)
Route::get('/profesores', function () {
    return User::role('profesor')->select('id', 'name', 'email')->get();
});

// Ruta pública para contacto
Route::post('/contacto', [ContactoPublicoController::class, 'store']);

// Rutas públicas para subida de archivos
Route::post('/upload/profile-image', [FileUploadController::class, 'uploadProfileImage']);
Route::post('/upload/course-image', [FileUploadController::class, 'uploadCourseImage']);
Route::post('/upload/multimedia', [FileUploadController::class, 'uploadMultimedia']);
Route::post('/upload/task-image', [FileUploadController::class, 'uploadTaskImage']);
Route::get('/files/{type}', [FileUploadController::class, 'getFilesByType']);

// Rutas públicas para recursos (solo lectura)
Route::get('/recursos', [RecursoController::class, 'index']);
Route::get('/recursos/{recurso}', [RecursoController::class, 'show']);
Route::get('/cursos/{curso}/recursos', [RecursoController::class, 'cursoRecursos']);
Route::get('/recursos/tipo/{tipo}', [RecursoController::class, 'recursosPorTipo']);
Route::get('/recursos/buscar', [RecursoController::class, 'buscar']); 