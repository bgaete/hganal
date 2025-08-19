<?php

namespace App\Providers;

use App\Models\PavilionReservation;
use App\Observers\PavilionReservationObserver;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        PavilionReservation::observe(PavilionReservationObserver::class);
    }
}
