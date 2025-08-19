<?php

use App\Http\Controllers\Api\V1\Admin\PatientReceptionPreInscriptionController;
use App\Http\Controllers\Api\V1\Auth\LoginController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')
    ->name('v1.')
    ->group(function () {

        Route::prefix('auth')
            ->name('auth.')
            ->group(function () {
                Route::post('/login', [LoginController::class, 'login'])->name('login');
                Route::post('/send-token-recovery-password', [LoginController::class, 'sendTokenRecoveryPassword'])->name('sendTokenRecoveryPassword');
                Route::post('/check-token-recovery-password', [LoginController::class, 'checkTokenRecoveryPassword'])->name('checkTokenRecoveryPassword');
                Route::get('/check-token', [LoginController::class, 'checkToken'])->name('checkToken');
                Route::post('/set-new-password', [LoginController::class, 'setNewPassword'])->name('setNewPassword');
                Route::post('/set-change-password', [LoginController::class, 'changePassword'])->name('changePassword');

            });

        Route::prefix('patient-reception-pre-inscription')
            ->name('patient-reception-pre-inscription.')
            ->group(function () {
                Route::post('/', [PatientReceptionPreInscriptionController::class, 'store'])->name('store');
                Route::get('/{token_pre_inscription}', [PatientReceptionPreInscriptionController::class, 'getByToken'])->name('getByToken');
            });

        include 'admin.php';

        include 'shared.php';

//        include 'tests.php';
    });
