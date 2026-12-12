<?php

namespace Tests\Feature;

use App\Models\PreRegistration;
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
            'business_sector' => 'Servicios profesionales',
            'company_location' => 'Guadalajara, Jalisco',
            'company_description' => 'Ofrecemos soluciones para negocios locales.',
            'collaboration_interests' => ['strategic_alliances', 'joint_projects'],
            'website_url' => 'https://empresa-ejemplo.com',
            'social_media_url' => 'https://instagram.com/empresa-ejemplo',
            'review_consent' => true,
            'email' => 'ana@ejemplo.com',
            'phone' => '3331234567',
            'message' => 'Me interesa aparecer en el directorio.',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'registrant_type' => 'company',
            'contact_name' => 'Ana López',
            'company_name' => 'Empresa Ejemplo',
            'business_sector' => 'Servicios profesionales',
            'company_location' => 'Guadalajara, Jalisco',
            'company_description' => 'Ofrecemos soluciones para negocios locales.',
            'website_url' => 'https://empresa-ejemplo.com',
            'social_media_url' => 'https://instagram.com/empresa-ejemplo',
            'email' => 'ana@ejemplo.com',
            'phone' => '3331234567',
        ]);
        $registration = PreRegistration::query()->firstOrFail();
        $this->assertSame(['strategic_alliances', 'joint_projects'], $registration->collaboration_interests);
        $this->assertNotNull($registration->review_consented_at);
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
            'business_sector' => 'Dato anterior',
            'company_location' => 'Dato anterior',
            'company_description' => 'Dato anterior',
            'collaboration_interests' => ['invalid_option'],
            'website_url' => 'no-es-una-url',
            'social_media_url' => 'otra-url-invalida',
            'review_consent' => true,
            'email' => 'luis@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'registrant_type' => 'person',
            'contact_name' => 'Luis Pérez',
            'company_name' => null,
            'business_sector' => null,
            'company_location' => null,
            'company_description' => null,
            'collaboration_interests' => null,
            'website_url' => null,
            'social_media_url' => null,
            'review_consented_at' => null,
            'email' => 'luis@ejemplo.com',
            'phone' => '3312345678',
        ]);
    }

    public function test_company_links_without_protocol_are_accepted_and_saved_as_https(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'Ana López',
            'company_name' => 'Empresa Ejemplo',
            'business_sector' => 'Servicios profesionales',
            'company_location' => 'Guadalajara, Jalisco',
            'company_description' => 'Ofrecemos soluciones para negocios locales.',
            'collaboration_interests' => ['strategic_alliances'],
            'website_url' => 'empresa-ejemplo.com',
            'social_media_url' => 'instagram.com/empresa-ejemplo',
            'review_consent' => true,
            'email' => 'ana@ejemplo.com',
            'phone' => '3331234567',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'website_url' => 'https://empresa-ejemplo.com',
            'social_media_url' => 'https://instagram.com/empresa-ejemplo',
        ]);
    }

    public function test_phone_rejects_letters_and_incomplete_numbers(): void
    {
        foreach (['texto', '12345', '1234567890123456'] as $phone) {
            $this->post('/pre-registro', [
                'registrant_type' => 'person',
                'contact_name' => 'Luis Pérez',
                'email' => 'luis@ejemplo.com',
                'phone' => $phone,
                'consent' => true,
            ])->assertInvalid(['phone']);
        }

        $this->assertDatabaseCount('pre_registrations', 0);
    }

    public function test_phone_accepts_country_code_and_separators(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'person',
            'contact_name' => 'Luis Pérez',
            'email' => 'luis@ejemplo.com',
            'phone' => '+52 (33) 1234-5678',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'email' => 'luis@ejemplo.com',
            'phone' => '+52 (33) 1234-5678',
        ]);
    }

    public function test_company_details_and_review_consent_are_required(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'María Gómez',
            'email' => 'maria@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertInvalid([
            'company_name',
            'business_sector',
            'company_location',
            'company_description',
            'collaboration_interests',
            'review_consent',
        ]);

        $this->assertDatabaseCount('pre_registrations', 0);
    }

    public function test_optional_company_links_can_be_omitted(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'María Gómez',
            'company_name' => 'Taller Ejemplo',
            'business_sector' => 'Manufactura',
            'company_location' => 'León, Guanajuato',
            'company_description' => 'Fabricamos artículos para comercios locales.',
            'collaboration_interests' => ['suppliers'],
            'review_consent' => true,
            'email' => 'maria@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertRedirect('/pre-registro');

        $this->assertDatabaseHas('pre_registrations', [
            'company_name' => 'Taller Ejemplo',
            'website_url' => null,
            'social_media_url' => null,
        ]);
    }

    public function test_company_interests_and_optional_links_are_validated(): void
    {
        $this->post('/pre-registro', [
            'registrant_type' => 'company',
            'contact_name' => 'María Gómez',
            'company_name' => 'Taller Ejemplo',
            'business_sector' => 'Manufactura',
            'company_location' => 'León, Guanajuato',
            'company_description' => 'Fabricamos artículos para comercios locales.',
            'collaboration_interests' => ['invalid_option'],
            'review_consent' => false,
            'website_url' => 'no-es-una-url',
            'social_media_url' => 'otra-url-invalida',
            'email' => 'maria@ejemplo.com',
            'phone' => '3312345678',
            'consent' => true,
        ])->assertInvalid([
            'collaboration_interests.0',
            'review_consent',
            'website_url',
            'social_media_url',
        ]);

        $this->assertDatabaseCount('pre_registrations', 0);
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
