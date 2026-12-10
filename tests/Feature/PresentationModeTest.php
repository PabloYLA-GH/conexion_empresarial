<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PresentationModeTest extends TestCase
{
    public function test_public_pages_remain_available_in_presentation_mode(): void
    {
        config()->set('presentation.enabled', true);

        foreach (['/', '/directory', '/coming-soon', '/pre-registro', '/aviso-de-privacidad', '/terminos-de-uso', '/up'] as $path) {
            $this->get($path)->assertOk();
        }

        $this->get('/')
            ->assertInertia(fn (Assert $page) => $page
                ->where('presentationMode', true)
                ->etc());

        $this->call('HEAD', '/directory')->assertOk();
    }

    public function test_private_and_account_pages_are_unavailable_in_presentation_mode(): void
    {
        config()->set('presentation.enabled', true);

        foreach ([
            '/login',
            '/register',
            '/forgot-password',
            '/dashboard',
            '/dashboard/profile',
            '/settings/profile',
            '/settings/security',
            '/two-factor-challenge',
            '/.well-known/passkey-endpoints',
            '/welcome',
            '/connections',
        ] as $path) {
            $this->get($path)->assertNotFound();
        }
    }

    public function test_account_changes_are_unavailable_in_presentation_mode(): void
    {
        config()->set('presentation.enabled', true);

        $this->post('/login')->assertNotFound();
        $this->post('/register')->assertNotFound();
        $this->post('/logout')->assertNotFound();
        $this->post('/forgot-password')->assertNotFound();
        $this->patch('/settings/profile')->assertNotFound();
        $this->put('/settings/password')->assertNotFound();
        $this->delete('/settings/profile')->assertNotFound();
        $this->put('/storage/private/example')->assertNotFound();
        $this->post('/directory', ['_method' => 'GET'])->assertNotFound();
    }

    public function test_account_pages_remain_available_when_presentation_mode_is_disabled(): void
    {
        config()->set('presentation.enabled', false);

        $this->get('/login')->assertOk();
        $this->get('/login')
            ->assertInertia(fn (Assert $page) => $page
                ->where('presentationMode', false)
                ->etc());

        $this->get('/connections')->assertNotFound();
    }
}
