<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot()
{
    if (!User::where('email', 'admin@dern-support.com')->exists()) {
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@dern-support.com',
            'password' => Hash::make('admin12345'),
            'role' => 'admin',
        ]);
    }
}
}
