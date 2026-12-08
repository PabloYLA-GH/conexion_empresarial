<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PreRegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        config()->set('presentation.enabled', true);
    }

    public function test_the_form_is_available_in_presentation_mode(): void
    {
        $this->get('/pre-registro')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pre-registro')
                ->where('submitted', false)
                ->etc());

        $this->get('/login')->assertNotFound();
        $this->get('/register')->assertNotFound();
    }

    public function test_a_company_can_pre_register_without_creating_an_account(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'Ana López',
            'company_name' => 'Empresa Ejemplo',
            'email' => 'ana@ejemplo.com',
            'phone' => '3331234567',
            'message' => 'Me interesa aparecer en el directorio.',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'registrant_type' => 'company',
            'contact_name' => 'Ana López',
            'company_name' => 'Empresa Ejemplo',
            'email' => 'ana@ejemplo.com',
            'phone' => '3331234567',
        ]);
        $this->assertDatabaseCount('users', 0);

        $this->get('/pre-registro')
            ->assertInertia(fn (Assert $page) => $page
                ->where('submitted', true)
                ->etc());
    }

    public function test_a_person_can_pre_register_without_company_details(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'person',
            'contact_name' => 'Luis Pérez',
            'company_name' => 'Dato anterior',
            'email' => 'luis@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'registrant_type' => 'person',
            'contact_name' => 'Luis Pérez',
            'company_name' => null,
            'email' => 'luis@ejemplo.com',
            'phone' => '3312345678',
        ]);
    }

    public function test_a_company_name_is_optional(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'María Gómez',
            'email' => 'maria@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'registrant_type' => 'company',
            'contact_name' => 'María Gómez',
            'company_name' => null,
        ]);
    }

    public function test_invalid_or_unapproved_data_is_not_saved(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => '',
            'email' => 'correo-invalido',
            'consent' => false,
        ])->assertInvalid(['contact_name', 'phone', 'email', 'consent']);

        $this->assertDatabaseCount('pre_registrations', 0);
    }

    public function test_only_the_pre_registration_submission_is_publicly_writable(): void
    {
        $this->put('/pre-registro')->assertNotFound();
        $this->post('/register')->assertNotFound();
        $this->post('/login')->assertNotFound();
    }

    public function test_public_submissions_are_rate_limited(): void
    {
        $data = [
            'registrant_type' => 'person',
            'contact_name' => 'Ana López',
            'email' => 'ana@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ];

        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->post('/pre-registro', $data)->assertRedirect('/pre-registro');
        }

        $this->post('/pre-registro', $data)->assertStatus(429);
        $this->assertDatabaseCount('pre_registrations', 5);
    }
}
