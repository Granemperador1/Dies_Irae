<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Validator;

class FileUploadController extends Controller
{
    /**
     * Subir imagen de perfil
     */
    public function uploadProfileImage(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Error de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $file = $request->file('image');
            $fileName = 'profile_' . time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            
            // Guardar en storage/app/public/profiles
            $path = $file->storeAs('profiles', $fileName, 'public');
            
            // URL pública del archivo
            $url = Storage::disk('public')->url($path);

            return response()->json([
                'success' => true,
                'message' => 'Imagen de perfil subida exitosamente',
                'data' => [
                    'filename' => $fileName,
                    'path' => $path,
                    'url' => $url
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al subir la imagen: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Subir imagen de curso
     */
    public function uploadCourseImage(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Error de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $file = $request->file('image');
            $fileName = 'course_' . time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            
            // Guardar en storage/app/public/courses
            $path = $file->storeAs('courses', $fileName, 'public');
            
            // URL pública del archivo
            $url = Storage::disk('public')->url($path);

            return response()->json([
                'success' => true,
                'message' => 'Imagen de curso subida exitosamente',
                'data' => [
                    'filename' => $fileName,
                    'path' => $path,
                    'url' => $url
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al subir la imagen: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Subir archivo multimedia (videos, documentos, etc.)
     */
    public function uploadMultimedia(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'file' => 'required|file|mimes:mp4,avi,mov,pdf,doc,docx,ppt,pptx,txt|max:10240' // 10MB max
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Error de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $file = $request->file('file');
            $fileName = 'multimedia_' . time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            
            // Guardar en storage/app/public/multimedia
            $path = $file->storeAs('multimedia', $fileName, 'public');
            
            // URL pública del archivo
            $url = Storage::disk('public')->url($path);

            return response()->json([
                'success' => true,
                'message' => 'Archivo subido exitosamente',
                'data' => [
                    'filename' => $fileName,
                    'path' => $path,
                    'url' => $url,
                    'size' => $file->getSize(),
                    'mime_type' => $file->getMimeType()
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al subir el archivo: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Subir imagen de tarea
     */
    public function uploadTaskImage(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Error de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $file = $request->file('image');
            $fileName = 'task_' . time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            
            // Guardar en storage/app/public/tasks
            $path = $file->storeAs('tasks', $fileName, 'public');
            
            // URL pública del archivo
            $url = Storage::disk('public')->url($path);

            return response()->json([
                'success' => true,
                'message' => 'Imagen de tarea subida exitosamente',
                'data' => [
                    'filename' => $fileName,
                    'path' => $path,
                    'url' => $url
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al subir la imagen: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Eliminar archivo
     */
    public function deleteFile(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'path' => 'required|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Error de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $path = $request->input('path');
            
            if (Storage::disk('public')->exists($path)) {
                Storage::disk('public')->delete($path);
                
                return response()->json([
                    'success' => true,
                    'message' => 'Archivo eliminado exitosamente'
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'El archivo no existe'
                ], 404);
            }

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al eliminar el archivo: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener lista de archivos por tipo
     */
    public function getFilesByType(Request $request)
    {
        $type = $request->input('type', 'all');
        
        try {
            $files = [];
            
            switch ($type) {
                case 'profiles':
                    $files = Storage::disk('public')->files('profiles');
                    break;
                case 'courses':
                    $files = Storage::disk('public')->files('courses');
                    break;
                case 'multimedia':
                    $files = Storage::disk('public')->files('multimedia');
                    break;
                case 'tasks':
                    $files = Storage::disk('public')->files('tasks');
                    break;
                default:
                    $files = Storage::disk('public')->allFiles();
            }

            $fileList = [];
            foreach ($files as $file) {
                $fileList[] = [
                    'name' => basename($file),
                    'path' => $file,
                    'url' => Storage::disk('public')->url($file),
                    'size' => Storage::disk('public')->size($file),
                    'last_modified' => Storage::disk('public')->lastModified($file)
                ];
            }

            return response()->json([
                'success' => true,
                'data' => $fileList
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener los archivos: ' . $e->getMessage()
            ], 500);
        }
    }
} 