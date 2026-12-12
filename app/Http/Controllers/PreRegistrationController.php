<?php

namespace App\Http\Controllers;

use App\Models\PreRegistration;
use Closure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PreRegistrationController extends Controller
{
    private const COLLABORATION_INTERESTS = [
        'strategic_alliances',
        'suppliers',
        'clients',
        'joint_projects',
        'training',
    ];

    public function store(Request $request): RedirectResponse
    {
        if ($request->input('registrant_type') === 'company') {
            foreach (['website_url', 'social_media_url'] as $field) {
                $url = $request->input($field);

                if (! is_string($url) || trim($url) === '') {
                    continue;
                }

                $url = trim($url);
                $request->merge([
                    $field => preg_match('/^https?:\/\//i', $url) === 1
                        ? $url
                        : 'https://'.$url,
                ]);
            }
        }

        $validated = $request->validate([
            'registrant_type' => ['required', Rule::in(['person', 'company'])],
            'contact_name' => ['required', 'string', 'max:120'],
            'company_name' => ['exclude_unless:registrant_type,company', 'required', 'string', 'max:160'],
            'business_sector' => ['exclude_unless:registrant_type,company', 'required', 'string', 'max:120'],
            'company_location' => ['exclude_unless:registrant_type,company', 'required', 'string', 'max:160'],
            'company_description' => ['exclude_unless:registrant_type,company', 'required', 'string', 'max:2000'],
            'collaboration_interests' => ['exclude_unless:registrant_type,company', 'required', 'array', 'min:1', 'max:5'],
            'collaboration_interests.*' => ['exclude_unless:registrant_type,company', 'string', Rule::in(self::COLLABORATION_INTERESTS), 'distinct'],
            'website_url' => [
                'exclude_unless:registrant_type,company',
                'nullable',
                'bail',
                'url:http,https',
                'max:255',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $host = is_string($value) ? parse_url($value, PHP_URL_HOST) : null;

                    if (! is_string($host) || ! str_contains($host, '.')) {
                        $fail('Escribe un sitio web válido, por ejemplo miempresa.com.');
                    }
                },
            ],
            'social_media_url' => [
                'exclude_unless:registrant_type,company',
                'nullable',
                'bail',
                'url:http,https',
                'max:255',
                function (string $attribute, mixed $value, Closure $fail): void {
                    $host = is_string($value) ? parse_url($value, PHP_URL_HOST) : null;

                    if (! is_string($host) || ! str_contains($host, '.')) {
                        $fail('Escribe un enlace a red social válido, por ejemplo instagram.com/miempresa.');
                    }
                },
            ],
            'review_consent' => ['exclude_unless:registrant_type,company', 'accepted'],
            'email' => ['required', 'email:rfc', 'max:255'],
            'phone' => [
                'required',
                'string',
                'max:30',
                function (string $attribute, mixed $value, Closure $fail): void {
                    if (! is_string($value)) {
                        return;
                    }

                    $digits = preg_replace('/\D/', '', $value) ?? '';

                    if (
                        preg_match('/^\+?[0-9](?:[0-9 .()-]*[0-9])?$/D', $value) !== 1
                        || strlen($digits) < 10
                        || strlen($digits) > 15
                    ) {
                        $fail('Escribe un teléfono válido de 10 a 15 dígitos.');
                    }
                },
            ],
            'message' => ['nullable', 'string', 'max:1000'],
            'consent' => ['accepted'],
        ], [
            'required' => 'El campo :attribute es obligatorio.',
            'accepted' => 'Debes autorizar el uso de tus datos para contacto.',
            'review_consent.accepted' => 'Debes autorizar la revisión de los datos de tu empresa.',
            'collaboration_interests.required' => 'Selecciona al menos un interés de colaboración.',
            'collaboration_interests.min' => 'Selecciona al menos un interés de colaboración.',
            'collaboration_interests.max' => 'Selecciona hasta cinco intereses de colaboración.',
            'collaboration_interests.*.in' => 'Selecciona intereses de colaboración válidos.',
            'email' => 'Escribe un correo electrónico válido.',
            'website_url.url' => 'Escribe un sitio web válido, por ejemplo miempresa.com.',
            'social_media_url.url' => 'Escribe un enlace a red social válido, por ejemplo instagram.com/miempresa.',
            'url' => 'Escribe una dirección web válida, incluyendo http:// o https://.',
            'in' => 'Selecciona un tipo de interesado válido.',
            'string' => 'El campo :attribute debe ser texto.',
            'max' => 'El campo :attribute no debe superar :max caracteres.',
        ], [
            'registrant_type' => 'tipo de interesado',
            'contact_name' => 'nombre de contacto',
            'company_name' => 'nombre de empresa',
            'business_sector' => 'giro de la empresa',
            'company_location' => 'ubicación de la empresa',
            'company_description' => 'descripción de la empresa',
            'collaboration_interests' => 'intereses de colaboración',
            'website_url' => 'sitio web',
            'social_media_url' => 'red social',
            'email' => 'correo electrónico',
            'phone' => 'teléfono',
            'message' => 'mensaje',
        ]);

        PreRegistration::create([
            'registrant_type' => $validated['registrant_type'],
            'contact_name' => $validated['contact_name'],
            'company_name' => $validated['registrant_type'] === 'company'
                ? $validated['company_name']
                : null,
            'business_sector' => $validated['business_sector'] ?? null,
            'company_location' => $validated['company_location'] ?? null,
            'company_description' => $validated['company_description'] ?? null,
            'collaboration_interests' => $validated['collaboration_interests'] ?? null,
            'website_url' => $validated['website_url'] ?? null,
            'social_media_url' => $validated['social_media_url'] ?? null,
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'message' => $validated['message'] ?? null,
            'consented_at' => now(),
            'review_consented_at' => $validated['registrant_type'] === 'company' ? now() : null,
        ]);

        return to_route('pre-registration.create')->with('preRegistrationSuccess', true);
    }
}
