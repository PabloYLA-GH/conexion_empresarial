<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pre_registrations', function (Blueprint $table) {
            $table->string('business_sector', 120)->nullable();
            $table->string('company_location', 160)->nullable();
            $table->text('company_description')->nullable();
            $table->json('collaboration_interests')->nullable();
            $table->string('website_url')->nullable();
            $table->string('social_media_url')->nullable();
            $table->timestamp('review_consented_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('pre_registrations', function (Blueprint $table) {
            $table->dropColumn([
                'business_sector',
                'company_location',
                'company_description',
                'collaboration_interests',
                'website_url',
                'social_media_url',
                'review_consented_at',
            ]);
        });
    }
};
