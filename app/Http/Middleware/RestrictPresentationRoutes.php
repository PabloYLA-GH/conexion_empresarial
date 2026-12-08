<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RestrictPresentationRoutes
{
    private const PUBLIC_PATHS = [
        '/',
        'directory',
        'coming-soon',
        'pre-registro',
        'aviso-de-privacidad',
        'terminos-de-uso',
        'up',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        if (config('presentation.enabled')) {
            $isPublicPage = in_array($request->path(), self::PUBLIC_PATHS, true);
            $isReadRequest = in_array($request->getRealMethod(), ['GET', 'HEAD'], true);
            $isPreRegistrationSubmit = $request->path() === 'pre-registro'
                && $request->getRealMethod() === 'POST';

            if ((! $isPublicPage || ! $isReadRequest) && ! $isPreRegistrationSubmit) {
                abort(404);
            }
        }

        return $next($request);
    }
}
