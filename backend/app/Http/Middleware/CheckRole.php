<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        if (!$request->user()) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $userRoles = $request->user()->roles->pluck('name')->toArray();
        
        // Manejar roles múltiples separados por |
        foreach ($roles as $roleGroup) {
            $roleArray = explode('|', $roleGroup);
            foreach ($roleArray as $role) {
                if (in_array($role, $userRoles)) {
                    return $next($request);
                }
            }
        }

        return response()->json(['message' => 'Acceso denegado'], 403);
    }
}
