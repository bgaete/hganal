<?php

use App\Http\Controllers\Api\V1\Admin\AssistantController;
use App\Http\Controllers\Api\V1\PavilionBudget\PavilionBudgetController;
use App\Http\Controllers\Api\V1\PavilionReservation\PavilionReservationController;
use App\Http\Controllers\Api\V1\PavilionReservation\PavilionVerificationController;
use App\Http\Controllers\Api\V1\SurgeonController;
use App\Http\Controllers\Api\V1\SurgeonTeamController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\PatientController;

Route::prefix('patients')
    ->name('patients.')
    ->group(function () {
        Route::get('/', [PatientController::class, 'index'])->name('index');
        Route::post('/store', [PatientController::class, 'store'])->name('store');
        Route::post('/update', [PatientController::class, 'update'])->name('update');
    });

Route::prefix('surgeon')
    ->name('surgeon.')
    ->group(function () {
        Route::post('dashboard/counter', [SurgeonController::class, 'getCounter'])->name('getCounter');
        Route::post('dashboard/reservations', [SurgeonController::class, 'getReservations'])->name('getReservations');
        Route::post('dashboard/reservation-chart', [SurgeonController::class, 'getReservationChart'])->name('getReservationChart');
    });

Route::prefix('assistants')
    ->name('assistants.')
    ->group(function () {
        Route::post('/surgeons', [AssistantController::class, 'getSurgeons'])->name('getSurgeons');
    });

Route::prefix('patients')
    ->name('patients.')
    ->group(function () {
        Route::get('/', [PatientController::class, 'index'])->name('index');
        Route::post('/store', [PatientController::class, 'store'])->name('store');
        Route::post('/update', [PatientController::class, 'update'])->name('update');
    });

Route::prefix('pavilion-reservations')
    ->name('pavilion-reservations.')
    ->group(function () {
        Route::get('/resources', [PavilionReservationController::class, 'resources'])->name('resources');
        Route::get('/pavilion-schedules-weekly', [PavilionReservationController::class, 'pavilionSchedulesWeekly'])->name('pavilionSchedulesWeekly');
        Route::get('/find-patient-by-id-number', [PavilionReservationController::class, 'findPatientByIdNumber'])->name('findPatientByIdNumber');
        Route::post('/get-recommended-minimum-clinical-samples', [PavilionReservationController::class, 'getRecommendedMinimumClinicalSamples'])->name('getRecommendedMinimumClinicalSamples');
        Route::get('/surgeon-team-by-surgeon-id', [PavilionReservationController::class, 'surgeonTeamBySurgeonId'])->name('surgeonTeamBySurgeonId');
        Route::post('/store', [PavilionReservationController::class, 'store'])->name('store');
        Route::get('/find-surgeon-by-id-number', [PavilionBudgetController::class, 'findSurgeonByIdNumber'])->name('findSurgeonByIdNumber');

        Route::prefix('verification')
            ->name('verification.')
            ->group(function () {
                Route::post('/totals', [PavilionVerificationController::class, 'totals'])->name('totals');
                Route::post('/calculate-time-box', [PavilionVerificationController::class, 'calculateTimeBox'])->name('calculateTimeBox');
            });
    });


Route::prefix('pavilion-budget')
    ->name('pavilion-budget.')
    ->group(function () {
        Route::get('/resources', [PavilionBudgetController::class, 'resources'])->name('resources');
        Route::get('/pavilion-schedules-weekly', [PavilionBudgetController::class, 'pavilionSchedulesWeekly'])->name('pavilionSchedulesWeekly');
        Route::get('/find-patient-by-id-number', [PavilionBudgetController::class, 'findPatientByIdNumber'])->name('findPatientByIdNumber');
        Route::post('/get-recommended-minimum-clinical-samples', [PavilionReservationController::class, 'getRecommendedMinimumClinicalSamples'])->name('getRecommendedMinimumClinicalSamples');
        Route::get('/find-surgeon-by-id-number', [PavilionBudgetController::class, 'findSurgeonByIdNumber'])->name('findSurgeonByIdNumber');
        Route::get('/surgeon-team-by-surgeon-id', [PavilionBudgetController::class, 'surgeonTeamBySurgeonId'])->name('surgeonTeamBySurgeonId');
        Route::post('/store', [PavilionBudgetController::class, 'store'])->name('store');
        Route::post('/store-other-user', [PavilionBudgetController::class, 'storeWithOtherUserType'])->name('storeWithOtherUserType');
        Route::get('/validate/{email}', [PavilionBudgetController::class, 'validateEmail'])->name('validateEmail');
        Route::post('/send-email', [PavilionBudgetController::class, 'sendEmail'])->name('sendEmail');
        Route::get('/download', [PavilionBudgetController::class, 'download'])->name('download');

        Route::prefix('verification')
            ->name('verification.')
            ->group(function () {
                Route::post('/totals', [PavilionVerificationController::class, 'totals'])->name('totals');
                Route::post('/calculate-time-box', [PavilionVerificationController::class, 'calculateTimeBox'])->name('calculateTimeBox');
            });
    });

Route::prefix('surgeon-teams')
    ->name('surgeon-teams.')
    ->group(function () {
        Route::get('/', [SurgeonTeamController::class, 'index'])->name('index');
        Route::post('/store', [SurgeonTeamController::class, 'store'])->name('store');
        Route::post('/update', [SurgeonTeamController::class, 'update'])->name('update');
    });
