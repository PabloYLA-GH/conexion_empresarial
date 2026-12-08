<?php

namespace App\Http\Controllers;

use App\Models\PreRegistration;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PreRegistrationController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'registrant_type' => ['required', Rule::in(['person', 'company'])],
            'contact_name' => ['required', 'string', 'max:120'],
            'company_name' => ['nullable', 'string', 'max:160'],
            'email' => ['required', 'email:rfc', 'max:255'],
            'phone' => ['required', 'string', 'max:30'],
            'message' => ['nullable', 'string', 'max:1000'],
            'consent' => ['accepted'],
        ], [
            'required' => 'El campo :attribute es obligatorio.',
            'accepted' => 'Debes autorizar el uso de tus datos para contacto.',
            'email' => 'Escribe un correo electrónico válido.',
            'in' => 'Selecciona un tipo de interesado válido.',
            'string' => 'El campo :attribute debe ser texto.',
            'max' => 'El campo :attribute no debe superar :max caracteres.',
        ], [
            'registrant_type' => 'tipo de interesado',
            'contact_name' => 'nombre de contacto',
            'company_name' => 'nombre de empresa',
            'email' => 'correo electrónico',
            'phone' => 'teléfono',
            'message' => 'mensaje',
        ]);

        PreRegistration::create([
            'registrant_type' => $validated['registrant_type'],
            'contact_name' => $validated['contact_name'],
            'company_name' => $validated['registrant_type'] === 'company'
                ? ($validated['company_name'] ?? null)
                : null,
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'message' => $validated['message'] ?? null,
            'consented_at' => now(),
        ]);

        return to_route('pre-registration.create')->with('preRegistrationSuccess', true);
    }
}
