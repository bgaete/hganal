<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\TestController;

Route::prefix('tests')
    ->name('tests.')
    ->group(function () {
        Route::get('/', [TestController::class, 'index'])->name('index');
    });
