<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'registrant_type',
    'contact_name',
    'company_name',
    'business_sector',
    'company_location',
    'company_description',
    'collaboration_interests',
    'website_url',
    'social_media_url',
    'email',
    'phone',
    'message',
    'consented_at',
    'review_consented_at',
])]
class PreRegistration extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'collaboration_interests' => 'array',
            'consented_at' => 'datetime',
            'review_consented_at' => 'datetime',
        ];
    }
}
