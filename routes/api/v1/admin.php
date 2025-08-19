<?php

use App\Http\Controllers\Api\V1\Admin\AdminController;
use App\Http\Controllers\Api\V1\Admin\AssistantController;
use App\Http\Controllers\Api\V1\Admin\DashboardController;
use App\Http\Controllers\Api\V1\Admin\HolidaysCalendarController;
use App\Http\Controllers\Api\V1\Admin\PatientController;
use App\Http\Controllers\Api\V1\Admin\PatientReceptionController;
use App\Http\Controllers\Api\V1\Admin\PatientReceptionPreInscriptionController;
use App\Http\Controllers\Api\V1\Admin\PavilionController;
use App\Http\Controllers\Api\V1\Admin\ClinicController;
use App\Http\Controllers\Api\V1\Admin\PavilionReservationToConfirmationController;
use App\Http\Controllers\Api\V1\Admin\PavilionScheduleController;
use App\Http\Controllers\Api\V1\Admin\PavilionReservationController;
use App\Http\Controllers\Api\V1\Admin\PavilionReservationRequestController;
use App\Http\Controllers\Api\V1\Admin\PatientRosterController;
use App\Http\Controllers\Api\V1\Admin\PostoperativeController;
use App\Http\Controllers\Api\V1\Admin\ProcedureController;
use App\Http\Controllers\Api\V1\Admin\RoleController;
use App\Http\Controllers\Api\V1\Admin\SettingController;
use App\Http\Controllers\Api\V1\Admin\SupplyController;
use App\Http\Controllers\Api\V1\Admin\SurgeonAssistantController;
use App\Http\Controllers\Api\V1\Admin\SurgeonController;
use App\Http\Controllers\Api\V1\Admin\PavilionTableController;
use App\Http\Controllers\Api\V1\Admin\SurgicalTableController;
use App\Http\Controllers\Api\V1\Admin\PavilionRequestAllowedMonthController;
use Illuminate\Support\Facades\Route;

Route::prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::prefix('pavilion-reservations')
            ->name('pavilion-reservations.')
            ->group(function () {
                Route::get('/', [PavilionReservationController::class, 'index'])->name('index');
                Route::get('/get/{id}', [PavilionReservationController::class, 'getPavilionReservation'])->name('getPavilionReservation');
                Route::post('/activate', [PavilionReservationController::class, 'activate'])->name('activate');
                Route::post('/accept', [PavilionReservationController::class, 'accept'])->name('accept');
                Route::post('/cancel', [PavilionReservationController::class, 'cancel'])->name('cancel');
                Route::post('/reject', [PavilionReservationController::class, 'reject'])->name('reject');
                Route::post('/mark-as-paid', [PavilionReservationController::class, 'markAsPaid'])->name('markAsPaid');
                Route::post('/update', [PavilionReservationController::class, 'update'])->name('update');
                Route::post('/set-anesthetist', [PavilionReservationController::class, 'setAnesthetist'])->name('setAnesthetist');
            });

        Route::prefix('pavilion-reservation-request')
            ->name('pavilion-reservation-request.')
            ->group(function () {
                Route::post('/store', [PavilionReservationRequestController::class, 'store'])->name('index');
            });

        Route::prefix('surgical-table')
            ->name('surgical-table.')
            ->group(function () {
                Route::get('get_surgical_table_by_date/{date}', [SurgicalTableController::class, 'getByDate'])->name('show');
                Route::get('download', [SurgicalTableController::class, 'download'])->name('download');
            });

        Route::prefix('pavilion-table')
            ->name('pavilion-table.')
            ->group(function () {
                Route::get('get_pavilion_table_by_month/{month}/{clinicId}', [PavilionTableController::class, 'getByMonthByClinicId'])->name('getByMonthByClinicId');
                Route::post('get_pavilion_table_by_week/{clinicId}', [PavilionTableController::class, 'getByWeek'])->name('getByWeek');
                Route::post('get_pavilion_table_by_day', [PavilionTableController::class, 'getByDay'])->name('getByDay');
                Route::get('download_export_week', [PavilionTableController::class, 'downloadExportWeek'])->name('downloadExportWeek');
                Route::get('download_export_month', [PavilionTableController::class, 'downloadExportMonth'])->name('downloadExportMonth');
                Route::get('download_export_day', [PavilionTableController::class, 'downloadExportDay'])->name('downloadExportDay');
            });

        Route::prefix('surgeons')
            ->name('surgeons.')
            ->group(function () {
                Route::get('/', [SurgeonController::class, 'index'])->name('index');
                Route::post('/', [SurgeonController::class, 'store'])->name('store');
                Route::get('export', [SurgeonController::class, 'export'])->name('export');
                Route::get('/{id}', [SurgeonController::class, 'show'])->name('show');
                Route::post('/staff_anesthetist', [SurgeonController::class, 'staffAnesthetist'])->name('staffAnesthetist');
                Route::get('intervention/{surgeon_id}', [SurgeonController::class, 'getHistoricalIntervention'])->name('getHistoricalIntervention');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SurgeonController::class, 'update'])->name('update');
                Route::delete('/{id}', [SurgeonController::class, 'destroy'])->name('destroy');
            });

        Route::prefix('assistants')
            ->name('assistants.')
            ->group(function () {
                Route::get('/', [AssistantController::class, 'index'])->name('index');
                Route::post('/', [AssistantController::class, 'store'])->name('store');
                Route::post('/save-surgeon', [AssistantController::class, 'saveSurgeon'])->name('saveSurgeon');
                Route::get('/{id}', [AssistantController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [AssistantController::class, 'update'])->name('update');
                Route::delete('/{id}', [AssistantController::class, 'destroy'])->name('destroy');
                Route::get('get/permissions', [AssistantController::class, 'getPermissionAssistant'])->name('getPermissionAssistant');
            });

        Route::prefix('dashboard')
            ->name('dashboard.')
            ->group(function () {
                Route::get('/counter', [DashboardController::class, 'getCounter'])->name('getCounter');
                Route::get('/reservation-paid-month', [DashboardController::class, 'getReservationPaidMonth'])->name('getReservationPaidMonth');
                Route::get('/reservations-by-clinic', [DashboardController::class, 'getReservationsByClinic'])->name('getReservationsByClinic');
            });
        Route::prefix('patients')
            ->name('patients.')
            ->group(function () {
                Route::get('/', [PatientController::class, 'index'])->name('index');
                Route::post('/', [PatientController::class, 'store'])->name('store');
                Route::get('export', [PatientController::class, 'export'])->name('export');
                Route::get('/{id}', [PatientController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [PatientController::class, 'update'])->name('update');
                Route::delete('/{id}', [PatientController::class, 'destroy'])->name('destroy');
            });
        Route::prefix('patient-reception')
            ->name('patient-reception.')
            ->group(function () {
                Route::get('/{reservation_status}', [PatientReceptionController::class, 'index'])->name('index');
                Route::post('/', [PatientReceptionController::class, 'store'])->name('store');
                Route::get('export', [PatientReceptionController::class, 'export'])->name('export');
                Route::get('/{id}/show', [PatientReceptionController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [PatientReceptionController::class, 'update'])->name('update');
            });

        Route::prefix('pavilion_reservation_to_confirmation')
            ->name('pavilion_reservation_to_confirmation.')
            ->group(function () {
                Route::get('/{reservation_status}', [PavilionReservationToConfirmationController::class, 'index'])->name('index');
                Route::get('/get/procedures', [PavilionReservationToConfirmationController::class, 'procedures'])->name('procedures');
                Route::post('/', [PavilionReservationToConfirmationController::class, 'store'])->name('store');
                Route::get('export', [PavilionReservationToConfirmationController::class, 'export'])->name('export');
                Route::get('/{id}', [PavilionReservationToConfirmationController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [PavilionReservationToConfirmationController::class, 'update'])->name('update');
            });

        Route::prefix('patient-rosters')
            ->name('patient-rosters.')
            ->group(function () {
                Route::get('/{date}', [PatientRosterController::class, 'index'])->name('index');
                Route::get('/export/{date}/excel', [PatientRosterController::class, 'exportExcel'])->name('exportExcel');
                Route::get('/export/{date}/pdf', [PatientRosterController::class, 'exportPdf'])->name('exportPdf');
            });

        Route::prefix('postoperatives')
            ->name('postoperatives.')
            ->group(function () {
                Route::get('/{date}', [PostoperativeController::class, 'index'])->name('index');
                Route::post('/discharge', [PostoperativeController::class, 'discharge'])->name('discharge');

                Route::prefix('adverse-events')
                    ->name('adverse-events.')
                    ->group(function () {
                        Route::get('/{id}', [PostoperativeController::class, 'getAdverseEvents'])->name('getAdverseEvents');
                        Route::post('/store', [PostoperativeController::class, 'storeAdverseEvent'])->name('storeAdverseEvent');
                        Route::post('/update/{id}', [PostoperativeController::class, 'updateAdverseEvent'])->name('updateAdverseEvent');
                    });
            });

        Route::prefix('admins')
            ->name('admins.')
            ->group(function () {
                Route::get('/', [AdminController::class, 'index'])->name('index');
                Route::post('/', [AdminController::class, 'store'])->name('store');
                Route::get('/{id}', [AdminController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [AdminController::class, 'update'])->name('update');
                Route::delete('/{id}', [AdminController::class, 'destroy'])->name('destroy');
            });
        Route::prefix('holiday_calendars')
            ->name('holiday_calendars.')
            ->group(function () {
                Route::get('/', [HolidaysCalendarController::class, 'index'])->name('index');
                Route::post('/', [HolidaysCalendarController::class, 'store'])->name('store');
                Route::get('/{id}', [HolidaysCalendarController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [HolidaysCalendarController::class, 'update'])->name('update');
                Route::delete('/{id}', [HolidaysCalendarController::class, 'destroy'])->name('destroy');
            });
        Route::prefix('procedures')
            ->name('procedures.')
            ->group(function () {
                Route::get('/', [ProcedureController::class, 'index'])->name('index');
                Route::post('/', [ProcedureController::class, 'store'])->name('store');
                Route::post('/default_biopsy', [ProcedureController::class, 'defaultBiopsy'])->name('defaultBiopsy');
                Route::post('/active', [ProcedureController::class, 'active'])->name('active');
                Route::get('/create', [ProcedureController::class, 'create'])->name('create');
                Route::get('{id}/edit', [ProcedureController::class, 'edit'])->name('edit');
                Route::get('/{id}', [ProcedureController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [ProcedureController::class, 'update'])->name('update');
            });
        Route::prefix('supplies')
            ->name('supplies.')
            ->group(function () {
                Route::get('/', [SupplyController::class, 'index'])->name('index');
                Route::post('/', [SupplyController::class, 'store'])->name('store');
                Route::post('/active', [SupplyController::class, 'active'])->name('active');
                Route::get('/create', [SupplyController::class, 'create'])->name('create');
                Route::get('{id}/edit', [SupplyController::class, 'edit'])->name('edit');
                Route::get('/{id}', [SupplyController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SupplyController::class, 'update'])->name('update');
            });
        Route::prefix('settings')
            ->name('settings.')
            ->group(function () {
                Route::get('/', [SettingController::class, 'index'])->name('index');
                Route::post('/', [SettingController::class, 'store'])->name('store');
                Route::get('/{id}', [SettingController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SettingController::class, 'update'])->name('update');
            });

        Route::prefix('setting-pavilion-request-allowed-months')
            ->name('setting-pavilion-request-allowed-months.')
            ->group(function () {
                Route::get('/', [PavilionRequestAllowedMonthController::class, 'index'])->name('index');
                Route::post('/add', [PavilionRequestAllowedMonthController::class, 'addMonth'])->name('addMonth');
                Route::post('/remove', [PavilionRequestAllowedMonthController::class, 'removeMonth'])->name('removeMonth');
            });

        Route::prefix('roles')
            ->name('roles.')
            ->group(function () {
                Route::get('/get-all-permissions', [RoleController::class, 'getAllPermissions'])->name('getAllPermissions');
                Route::get('/', [RoleController::class, 'index'])->name('index');
                Route::post('/', [RoleController::class, 'store'])->name('store');
                Route::get('/{id}', [RoleController::class, 'show'])->name('show');
                Route::delete('/{id}', [RoleController::class, 'destroy'])->name('destroy');

                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [RoleController::class, 'update'])->name('update');
            });

        Route::prefix('surgeon-assistant')
            ->name('surgeon-assistant.')
            ->group(function () {
                Route::get('/', [SurgeonAssistantController::class, 'index'])->name('index');
            });
        Route::prefix('academic-backgrounds')
            ->name('academic-backgrounds.')
            ->group(function () {
                Route::get('/by-surgeon/{surgeonId}', [SurgeonController::class, 'getAllAcademicBackgrounds'])->name('getAllAcademicBackgrounds');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SurgeonController::class, 'updateAcademicBackground'])->name('updateAcademicBackground');
                Route::get('/{id}', [SurgeonController::class, 'showAcademicBackground'])->name('showAcademicBackground');
                Route::post('/', [SurgeonController::class, 'saveAcademicBackground'])->name('saveAcademicBackground');
                Route::delete('/{id}', [SurgeonController::class, 'destroyAcademicBackground'])->name('destroyAcademicBackground');
            });

        Route::prefix('work-experiences')
            ->name('work-experiences.')
            ->group(function () {
                Route::get('/by-surgeon/{surgeonId}', [SurgeonController::class, 'getAllWorkExperiences'])->name('getAllWorkExperiences');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SurgeonController::class, 'updateWorkExperience'])->name('updateWorkExperience');
                Route::get('/{id}', [SurgeonController::class, 'showWorkExperience'])->name('showWorkExperience');
                Route::post('/', [SurgeonController::class, 'saveWorkExperience'])->name('saveWorkExperience');
                Route::delete('/{id}', [SurgeonController::class, 'destroyWorkExperience'])->name('destroyWorkExperience');
            });


        Route::prefix('schedule-block')
            ->name('schedule-block.')
            ->group(function () {
                Route::post('/', [SurgeonController::class, 'getScheduleBlock'])->name('getScheduleBlock');
                Route::post('/store', [SurgeonController::class, 'saveEventScheduleBlock'])->name('saveEventScheduleBlock');
                Route::post('/delete', [SurgeonController::class, 'deleteEventScheduleBlock'])->name('deleteEventScheduleBlock');
            });

        Route::prefix('schedule-pavilion-reservation')
            ->name('schedule-pavilion-reservation.')
            ->group(function () {
                Route::post('/', [PavilionReservationController::class, 'getAllScheduleNotAvailable'])->name('getAllScheduleNotAvailable');
                Route::post('/get-schedule', [PavilionReservationController::class, 'getAllScheduleNotAvailableAllPavilion'])->name('getAllScheduleNotAvailableAllPavilion');
                Route::post('/get-schedule-range-date', [PavilionReservationController::class, 'getAllScheduleNotAvailableAllPavilionRangeDate'])->name('getAllScheduleNotAvailableAllPavilionRangeDate');
                Route::post('/store', [PavilionReservationController::class, 'saveEventScheduleReservation'])->name('saveEventScheduleReservation');
                Route::post('/delete', [PavilionReservationController::class, 'deleteEventScheduleReservation'])->name('deleteEventScheduleReservation');
                Route::get('/export/excel', [PavilionReservationController::class, 'exportExcel'])->name('exportExcel');
            });

        Route::prefix('pavilions')
            ->name('pavilions.')
            ->group(function () {
                Route::get('/', [PavilionController::class, 'index'])->name('index');
                Route::post('/', [PavilionController::class, 'store'])->name('store');
                Route::get('/{id}', [PavilionController::class, 'show'])->name('show');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [PavilionController::class, 'update'])->name('update');
                Route::delete('/{id}', [PavilionController::class, 'destroy'])->name('destroy');
            });

        Route::prefix('clinics')
            ->name('clinics.')
            ->group(function () {
                Route::get('/', [ClinicController::class, 'index'])->name('index');
                Route::post('/', [ClinicController::class, 'store'])->name('store');
                Route::get('/{id}', [ClinicController::class, 'show'])->name('show');
                Route::get('/pavilions/{id}', [ClinicController::class, 'getPavilionsByClinics'])->name('pavilions-by-clinics');
                Route::get('/surgeon-by-clinics/{id}', [ClinicController::class, 'getPavilionsByClinics'])->name('surgeon-by-clinics');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [ClinicController::class, 'update'])->name('update');
                Route::delete('/{id}', [ClinicController::class, 'destroy'])->name('destroy');
            });

        Route::prefix('schedule-pavilion')
            ->name('schedule-pavilion.')
            ->group(function () {
                Route::get('/{id}', [PavilionScheduleController::class, 'index'])->name('index');
                Route::post('/store', [PavilionScheduleController::class, 'store'])->name('store');
                Route::post('/delete', [PavilionScheduleController::class, 'delete'])->name('delete');
            });

        Route::prefix('surgeon-team')
            ->name('surgeon-team.')
            ->group(function () {
                Route::get('/by-surgeon/{surgeonId}', [SurgeonController::class, 'getAllSurgeonTeams'])->name('getAllSurgeonTeams');
                Route::match(['PUT', 'PATCH', 'POST'], '/{id}', [SurgeonController::class, 'updateSurgeonTeam'])->name('updateSurgeonTeam');
                Route::get('/{id}', [SurgeonController::class, 'showSurgeonTeam'])->name('showSurgeonTeam');
                Route::post('/', [SurgeonController::class, 'saveSurgeonTeam'])->name('saveSurgeonTeam');
                Route::delete('/{id}', [SurgeonController::class, 'destroySurgeonTeam'])->name('destroySurgeonTeam');
            });

        Route::prefix('discount-surgeon-procedure')
            ->name('discount-surgeon-procedure.')
            ->group(function () {
                Route::get('/{surgeonId}', [SurgeonController::class, 'getDiscountSurgeonProcedure'])->name('getDiscountSurgeonProcedure');
                Route::post('/store/{surgeonId}', [SurgeonController::class, 'saveDiscountSurgeon'])->name('saveDiscountSurgeon');
                Route::get('/edit/{discountId}', [SurgeonController::class, 'editDiscountSurgeonProcedure'])->name('editDiscountSurgeonProcedure');
                Route::put('/update/{discountId}', [SurgeonController::class, 'updateDiscountSurgeon'])->name('updateDiscountSurgeon');
                Route::delete('/{id}', [SurgeonController::class, 'destroyDiscountSurgeon'])->name('destroyDiscountSurgeon');
            });
    });
