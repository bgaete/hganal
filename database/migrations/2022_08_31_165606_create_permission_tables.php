<?php

use App\Models\Admin;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;
use Spatie\Permission\Models\Permission;

class CreatePermissionTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        $tableNames = config('permission.table_names');
        $columnNames = config('permission.column_names');


        Schema::create($tableNames['permissions'], function (Blueprint $table) {
            $table->increments('id');
            $table->string('name');
            $table->string('public_name')->nullable();
            $table->string('public_group')->nullable();
            $table->text('public_description')->nullable();
            $table->string('guard_name');
            $table->timestamps();
        });

        Schema::create($tableNames['roles'], function (Blueprint $table) {
            $table->increments('id');
            $table->string('name');
            $table->string('guard_name');
            $table->timestamps();
        });


        Schema::create($tableNames['model_has_permissions'], function (Blueprint $table) use ($tableNames, $columnNames) {
            $table->unsignedInteger('permission_id');

            $table->string('model_type');
            $table->unsignedBigInteger($columnNames['model_morph_key']);
            $table->index([$columnNames['model_morph_key'], 'model_type',], 'model_has_permissions_model_id_model_type_index');

            $table->foreign('permission_id')
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            $table->primary(['permission_id', $columnNames['model_morph_key'], 'model_type'],
                'model_has_permissions_permission_model_type_primary');
        });

        Schema::create($tableNames['model_has_roles'], function (Blueprint $table) use ($tableNames, $columnNames) {
            $table->unsignedInteger('role_id');

            $table->string('model_type');
            $table->unsignedBigInteger($columnNames['model_morph_key']);
            $table->index([$columnNames['model_morph_key'], 'model_type',], 'model_has_roles_model_id_model_type_index');

            $table->foreign('role_id')
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            $table->primary(['role_id', $columnNames['model_morph_key'], 'model_type'],
                'model_has_roles_role_model_type_primary');
        });

        Schema::create($tableNames['role_has_permissions'], function (Blueprint $table) use ($tableNames) {
            $table->unsignedInteger('permission_id');
            $table->unsignedInteger('role_id');

            $table->foreign('permission_id')
                ->references('id')
                ->on($tableNames['permissions'])
                ->onDelete('cascade');

            $table->foreign('role_id')
                ->references('id')
                ->on($tableNames['roles'])
                ->onDelete('cascade');

            $table->primary(['permission_id', 'role_id'], 'role_has_permissions_permission_id_role_id_primary');
        });

        app('cache')
            ->store(config('permission.cache.store') != 'default' ? config('permission.cache.store') : null)
            ->forget(config('permission.cache.key'));

        $this->load();

    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        $tableNames = config('permission.table_names');

        Schema::drop($tableNames['role_has_permissions']);
        Schema::drop($tableNames['model_has_roles']);
        Schema::drop($tableNames['model_has_permissions']);
        Schema::drop($tableNames['roles']);
        Schema::drop($tableNames['permissions']);
    }

    function load()
    {
        $role = Spatie\Permission\Models\Role::create(['name' => 'Admin', 'guard_name' => 'admin']);

        Permission::create([
            'name' => 'admin.pavilion-reservations.index',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite ver la lista de reservas.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.getPavilionReservation',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Ver una reserva',
            'public_description' => 'Permite ver una reserva en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.activate',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Activa una reserva',
            'public_description' => 'Permite cambiar esta de una reserva a creada.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.accept',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Aceptar reserva',
            'public_description' => 'Permite aceptar una reserva.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.cancel',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Cancelar reserva',
            'public_description' => 'Permite cancelar reservas.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.reject',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Rechazar reservas',
            'public_description' => 'Permite rechazar reserva.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.markAsPaid',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Marcar como pagada',
            'public_description' => 'Permite marcar la reserva como pagada.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservations.update',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'Actualizar reservas',
            'public_description' => 'Permite actualizar la reserva.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-reservation-request.index',
            'public_group' => 'Reserva Pabellones',
            'public_name' => 'crear reserva',
            'public_description' => 'Permite crear una reserva.'
        ]);

        Permission::create([
            'name' => 'admin.surgical-table.show',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Ver reservas por fecha',
            'public_description' => 'Permite ver las reservas en un rango de fecha.'
        ]);




        Permission::create([
            'name' => 'admin.pavilion-budget.index',
            'public_group' => 'Presupuesto',
            'public_name' => 'Crear presupuesto',
            'public_description' => 'Permite crear un presupuesto.'
        ]);


        Permission::create([
            'name' => 'admin.surgical-table.download',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descargar tabla quirurgica diaria',
            'public_description' => 'Permite descargar la tabla quirurgica diaria.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion-table.getByMonth',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Tabla de pabellones mesual',
            'public_description' => 'Muestra las reservas agendadas por mes.'
        ]);
        Permission::create([
            'name' => 'admin.pavilion-table.getByWeek',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Tabla de pabellones semanal',
            'public_description' => 'Muestra las reservas agendadas por semana.'
        ]);
        Permission::create([
            'name' => 'admin.pavilion-table.downloadExportWeek',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descarga tabla de pabellones semanal',
            'public_description' => 'Descarga las reservas agendadas por semana.'
        ]);
        Permission::create([
            'name' => 'admin.pavilion-table.downloadExportMonth',
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descarga tabla de pabellones mensual',
            'public_description' => 'Descarga las reservas agendadas por mes.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.index',
            'public_group' => 'Cirujanos',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite ver la lista de cirujanos.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.store',
            'public_group' => 'Cirujanos',
            'public_name' => 'Crear Cirujano',
            'public_description' => 'Permite crear cirujano.'
        ]);


        Permission::create([
            'name' => 'admin.surgeons.export',
            'public_group' => 'Cirujanos',
            'public_name' => 'Descargar listado de cirujanos',
            'public_description' => 'Permite descargar la lista de cirujanos.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.show',
            'public_group' => 'Cirujanos',
            'public_name' => 'Ver información cirujano',
            'public_description' => 'Permite ver la información del cirujano en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.staffAnesthetist',
            'public_group' => 'Cirujanos',
            'public_name' => 'Staff anestesista',
            'public_description' => 'Permite ver Staff anestesista.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.getHistoricalIntervention',
            'public_group' => 'Cirujanos',
            'public_name' => 'Historial de intervenciones',
            'public_description' => 'Permite ver el historial de intervenciones.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.update',
            'public_group' => 'Cirujanos',
            'public_name' => 'Actualizar cirujano',
            'public_description' => 'Permite actualizar información de cirujano.'
        ]);

        Permission::create([
            'name' => 'admin.surgeons.destroy',
            'public_group' => 'Cirujanos',
            'public_name' => 'Eliminar cirujano',
            'public_description' => 'Permite eliminar información de cirujano.'
        ]);


        Permission::create([
            'name' => 'admin.assistants.index',
            'public_group' => 'Asistentes',
            'public_name' => 'Listado Asistentes',
            'public_description' => 'Permite ver listado de asistentes.'
        ]);

        Permission::create([
            'name' => 'admin.assistants.store',
            'public_group' => 'Asistentes',
            'public_name' => 'Crear Asistente',
            'public_description' => 'Permite crear asistente.'
        ]);
        Permission::create([
            'name' => 'admin.assistants.saveSurgeon',
            'public_group' => 'Asistentes',
            'public_name' => 'Asignar Cirujano',
            'public_description' => 'Permite asignar cirujanos a un asistente.'
        ]);

        Permission::create([
            'name' => 'admin.assistants.show',
            'public_group' => 'Asistentes',
            'public_name' => 'Ver Asistente',
            'public_description' => 'Permite ver asistente en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.assistants.update',
            'public_group' => 'Asistentes',
            'public_name' => 'Actualizar Asistente',
            'public_description' => 'Permite actualizar asistente.'
        ]);

        Permission::create([
            'name' => 'admin.assistants.destroy',
            'public_group' => 'Asistentes',
            'public_name' => 'Eliminar Asistente',
            'public_description' => 'Permite eliminar asistente.'
        ]);

        Permission::create([
            'name' => 'admin.dashboard.getCounter',
            'public_group' => 'Tablero',
            'public_name' => 'Contadores',
            'public_description' => 'Muestra conteo de cirujanos, pacientes e intervenciones.'
        ]);

        Permission::create([
            'name' => 'admin.dashboard.getReservationPaidMonth',
            'public_group' => 'Tablero',
            'public_name' => 'Ganancia mensual',
            'public_description' => 'Permite ver la cantidad de procedimientos realizados en el mes y la ganancia mensual.'
        ]);

        Permission::create([
            'name' => 'admin.patients.index',
            'public_group' => 'Pacientes',
            'public_name' => 'Listado de pacientes',
            'public_description' => 'Permite ver la lista de pacientes.'
        ]);
        Permission::create([
            'name' => 'admin.patients.store',
            'public_group' => 'Pacientes',
            'public_name' => 'Crear pacientes',
            'public_description' => 'Permite crear paciente.'
        ]);
        Permission::create([
            'name' => 'admin.patients.export',
            'public_group' => 'Pacientes',
            'public_name' => 'Descargar listado de pacientes',
            'public_description' => 'Permite descargar el listado de pacientes.'
        ]);
        Permission::create([
            'name' => 'admin.patients.show',
            'public_group' => 'Pacientes',
            'public_name' => 'Ver pacientes',
            'public_description' => 'Permite ver infomación de paciente en detalle.'
        ]);
        Permission::create([
            'name' => 'admin.patients.update',
            'public_group' => 'Pacientes',
            'public_name' => 'Actualizar paciente',
            'public_description' => 'Permite actualizar paciente.'
        ]);
        Permission::create([
            'name' => 'admin.patients.destroy',
            'public_group' => 'Pacientes',
            'public_name' => 'Eliminar paciente',
            'public_description' => 'Permite eliminar paciente.'
        ]);


        Permission::create([
            'name' => 'admin.patient-reception.index',
            'public_group' => 'Pacientes recepcionados',
            'public_name' => 'Lista paciente recepcionado',
            'public_description' => 'Permite ver la lista pacientes recepcionados.'
        ]);

        Permission::create([
            'name' => 'admin.patient-reception.store',
            'public_group' => 'Pacientes recepcionados',
            'public_name' => 'Guardar paciente recepcionado',
            'public_description' => 'Permite guardar paciente como recepcionado.'
        ]);

        Permission::create([
            'name' => 'admin.patient-reception.show',
            'public_group' => 'Pacientes recepcionados',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite ver la lista de reservas.'
        ]);

        Permission::create([
            'name' => 'admin.patient-reception.update',
            'public_group' => 'Pacientes recepcionados',
            'public_name' => 'Actualizar paciente recepcionado',
            'public_description' => 'Permite actualizar paciente recepcionado.'
        ]);


        Permission::create([
            'name' => 'admin.pavilion_reservation_to_confirmation.index',
            'public_group' => 'Confirmación reserva',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite listar reservar listas para confirmación.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion_reservation_to_confirmation.store',
            'public_group' => 'Confirmación reserva',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite ver la lista de reservas.'
        ]);


        Permission::create([
            'name' => 'admin.pavilion_reservation_to_confirmation.show',
            'public_group' => 'Confirmación reserva',
            'public_name' => 'Ver reservas confirmadas',
            'public_description' => 'Permite ver en detalle reserva confirmada.'
        ]);

        Permission::create([
            'name' => 'admin.pavilion_reservation_to_confirmation.update',
            'public_group' => 'Confirmación reserva',
            'public_name' => 'Actualizar confirmación paciente',
            'public_description' => 'Permite actualizar reserva confirmada.'
        ]);

        Permission::create([
            'name' => 'admin.admins.index',
            'public_group' => 'Administradores',
            'public_name' => 'Listar administradores',
            'public_description' => 'Permite ver la lista de administradores.'
        ]);

        Permission::create([
            'name' => 'admin.admins.store',
            'public_group' => 'Administradores',
            'public_name' => 'Crear administradores',
            'public_description' => 'Permite crear administradores.'
        ]);

        Permission::create([
            'name' => 'admin.admins.show',
            'public_group' => 'Administradores',
            'public_name' => 'Mostrar administrador',
            'public_description' => 'Permite ver administrador en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.admins.update',
            'public_group' => 'Administradores',
            'public_name' => 'Actualizar administradores',
            'public_description' => 'Permite actualizar administradores.'
        ]);

        Permission::create([
            'name' => 'admin.admins.destroy',
            'public_group' => 'Administradores',
            'public_name' => 'Eliminar administradores',
            'public_description' => 'Permite eliminar administradores.'
        ]);



        Permission::create([
            'name' => 'admin.holiday_calendars.update',
            'public_group' => 'Días bloqueados',
            'public_name' => 'Actualizar días bloqueados',
            'public_description' => 'Permite actualizar días bloqueados.'
        ]);

        Permission::create([
            'name' => 'admin.holiday_calendars.destroy',
            'public_group' => 'Días bloqueados',
            'public_name' => 'Eliminar días bloqueados',
            'public_description' => 'Permite eliminar días bloqueados.'
        ]);

        Permission::create([
            'name' => 'admin.holiday_calendars.index',
            'public_group' => 'Días bloqueados',
            'public_name' => 'ver tablas de días bloqueados',
            'public_description' => 'Permite ver listado de días bloqueados.'
        ]);

        Permission::create([
            'name' => 'admin.holiday_calendars.store',
            'public_group' => 'Días bloqueados',
            'public_name' => 'Crear día bloqueado',
            'public_description' => 'Permite crear de día bloqueado.'
        ]);

        Permission::create([
            'name' => 'admin.holiday_calendars.show',
            'public_group' => 'Días bloqueados',
            'public_name' => 'ver día bloqueado',
            'public_description' => 'Permite ver detalle día bloqueado.'
        ]);


        Permission::create([
            'name' => 'admin.procedures.index',
            'public_group' => 'Procedimientos',
            'public_name' => 'Listar Procedimientos',
            'public_description' => 'Permite ver la lista de procedimientos.'
        ]);

        Permission::create([
            'name' => 'admin.procedures.store',
            'public_group' => 'Procedimientos',
            'public_name' => 'Crear procedimiento',
            'public_description' => 'Permite crear procedimiento'
        ]);

        Permission::create([
            'name' => 'admin.procedures.defaultBiopsy',
            'public_group' => 'Procedimientos',
            'public_name' => 'Procedimiento requiere biopsia',
            'public_description' => 'Permite ver si el procedimiento requiere biopsia.'
        ]);

        Permission::create([
            'name' => 'admin.procedures.create',
            'public_group' => 'Procedimientos',
            'public_name' => 'Crear procedimiento',
            'public_description' => 'Muestra información necesaria para crear.'
        ]);

        Permission::create([
            'name' => 'admin.procedures.edit',
            'public_group' => 'Procedimientos',
            'public_name' => 'Obtiene procedimiento a editar',
            'public_description' => 'Permite ver procedimiento a editar.'
        ]);

        Permission::create([
            'name' => 'admin.procedures.show',
            'public_group' => 'Procedimientos',
            'public_name' => 'Muestra un procedimiento',
            'public_description' => 'Permite ver procedimiento en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.procedures.update',
            'public_group' => 'Procedimientos',
            'public_name' => 'Actualiza un procedimiento',
            'public_description' => 'Permite actualizar procedimiento.'
        ]);


        Permission::create([
            'name' => 'admin.settings.index',
            'public_group' => 'Configuraciones',
            'public_name' => 'Listado de configuraciones',
            'public_description' => 'Permite ver la lista de configuraciones.'
        ]);

        Permission::create([
            'name' => 'admin.settings.store',
            'public_group' => 'Configuraciones',
            'public_name' => 'Crear configuración',
            'public_description' => 'Permite crear configuración.'
        ]);

        Permission::create([
            'name' => 'admin.settings.show',
            'public_group' => 'Configuraciones',
            'public_name' => 'Ver configuración',
            'public_description' => 'Permite ver configuración.'
        ]);

        Permission::create([
            'name' => 'admin.settings.update',
            'public_group' => 'Configuraciones',
            'public_name' => 'Actualizar configuraciones',
            'public_description' => 'Permite actualizar configuración.'
        ]);

        Permission::create([
            'name' => 'admin.roles.index',
            'public_group' => 'Roles y permisos',
            'public_name' => 'lista de roles',
            'public_description' => 'Permite listar roles.'
        ]);

        Permission::create([
            'name' => 'admin.roles.store',
            'public_group' => 'Roles y permisos',
            'public_name' => 'Crear roles',
            'public_description' => 'Permite crear roles.'
        ]);

        Permission::create([
            'name' => 'admin.roles.show',
            'public_group' => 'Roles y permisos',
            'public_name' => 'Muestra roles en detalle',
            'public_description' => 'Permite ver rol en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.roles.getAllPermissions',
            'public_group' => 'Roles y permisos',
            'public_name' => 'Listado de permisos',
            'public_description' => 'Permite ver el listado de permisos.'
        ]);

        Permission::create([
            'name' => 'admin.roles.update',
            'public_group' => 'Roles y permisos',
            'public_name' => 'Actualizar roles',
            'public_description' => 'Permite actualizar roles.'
        ]);


        Permission::create([
            'name' => 'admin.surgeon-assistant.index',
            'public_group' => 'Asistentes',
            'public_name' => 'Listado de cirujano-asistentes',
            'public_description' => 'Permite ver la lista de cirujanos asignado a asistentes.'
        ]);


        Permission::create([
            'name' => 'admin.academic-backgrounds.getAllAcademicBackgrounds',
            'public_group' => 'Cirujanos',
            'public_name' => 'Listar antecedentes Académicos',
            'public_description' => 'Permite ver la lista de antecedentes Académicos.'
        ]);


        Permission::create([
            'name' => 'admin.academic-backgrounds.updateAcademicBackground',
            'public_group' => 'Cirujanos',
            'public_name' => 'Actualizar antecedentes académico',
            'public_description' => 'Permite ver la lista de reservas.'
        ]);


        Permission::create([
            'name' => 'admin.academic-backgrounds.showAcademicBackground',
            'public_group' => 'Cirujanos',
            'public_name' => 'Ver antecedente académico',
            'public_description' => 'Permite ver antecedentes Académico.'
        ]);


        Permission::create([
            'name' => 'admin.academic-backgrounds.saveAcademicBackground',
            'public_group' => 'Cirujanos',
            'public_name' => 'Guardar antecedente académico',
            'public_description' => 'Permite guardar antecedente Académico.'
        ]);


        Permission::create([
            'name' => 'admin.academic-backgrounds.destroyAcademicBackground',
            'public_group' => 'Cirujanos',
            'public_name' => 'Eliminar antecedentes académicos',
            'public_description' => 'Permite eliminar antecedente Académico.'
        ]);

        Permission::create([
            'name' => 'admin.work-experiences.getAllWorkExperiences',
            'public_group' => 'Cirujanos',
            'public_name' => 'Listado antecedentes Laborales',
            'public_description' => 'Permite ver la lista de antecedentes Laborales.'
        ]);


        Permission::create([
            'name' => 'admin.work-experiences.updateWorkExperience',
            'public_group' => 'Cirujanos',
            'public_name' => 'Actualizar antecedentes Laborales',
            'public_description' => 'Permite actualizar antecedentes Laborales.'
        ]);

        Permission::create([
            'name' => 'admin.work-experiences.showWorkExperience',
            'public_group' => 'Cirujanos',
            'public_name' => 'Ver antecedentes Laborales',
            'public_description' => 'Permite ver un antecedente laborar en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.work-experiences.saveWorkExperience',
            'public_group' => 'Cirujanos',
            'public_name' => 'Guardar antecedentes Laborales',
            'public_description' => 'Permite guardar antecedentes Laborales.'
        ]);

        Permission::create([
            'name' => 'admin.work-experiences.destroyWorkExperience',
            'public_group' => 'Cirujanos',
            'public_name' => 'Eliminar antecedentes Laborales',
            'public_description' => 'Permite eliminar antecedentes Laborales.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-block.getScheduleBlock',
            'public_group' => 'Calendario',
            'public_name' => 'Listar reservas',
            'public_description' => 'Permite ver la lista de reservas.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-block.saveEventScheduleBlock',
            'public_group' => 'Calendario',
            'public_name' => 'Crear Bloque.',
            'public_description' => 'Permite crear bloque en el calendario para cirujano.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-block.deleteEventScheduleBlock',
            'public_group' => 'Calendario',
            'public_name' => 'Eliminar bloque.',
            'public_description' => 'Permite eliminar bloque de cirujano.'
        ]);


        Permission::create([
            'name' => 'admin.schedule-pavilion-reservation.getAllScheduleNotAvailable',
            'public_group' => 'Calendario de reservas',
            'public_name' => 'Lista horarios no disponibles',
            'public_description' => 'Permite ver el listado de horarios no disponibles.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-pavilion-reservation.saveEventScheduleReservation',
            'public_group' => 'Calendario de reservas',
            'public_name' => 'Guardar horario reservado',
            'public_description' => 'Permite reservar un horario.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-pavilion-reservation.deleteEventScheduleReservation',
            'public_group' => 'Calendario de reservas',
            'public_name' => 'Eliminar horario reservado',
            'public_description' => 'Permite eliminar un horario reservado.'
        ]);

        Permission::create([
            'name' => 'admin.pavilions.index',
            'public_group' => 'Pabellones',
            'public_name' => 'Lista de pabellones',
            'public_description' => 'Permite ver listado de pabellones.'
        ]);

        Permission::create([
            'name' => 'admin.pavilions.store',
            'public_group' => 'Pabellones',
            'public_name' => 'Crear Pabellón',
            'public_description' => 'Permite crear pabellón.'
        ]);
        Permission::create([
            'name' => 'admin.pavilions.show',
            'public_group' => 'Pabellones',
            'public_name' => 'Ver pabellón',
            'public_description' => 'Permite ver detalle de pabellón.'
        ]);
        Permission::create([
            'name' => 'admin.pavilions.update',
            'public_group' => 'Pabellones',
            'public_name' => 'Actualizar pabellón',
            'public_description' => 'Permite actualizar pabellón.'
        ]);
        Permission::create([
            'name' => 'admin.pavilions.destroy',
            'public_group' => 'Pabellones',
            'public_name' => 'Eliminar pabellón',
            'public_description' => 'Permite eliminar pabellón.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-pavilion.index',
            'public_group' => 'Pabellones',
            'public_name' => 'Horario bloqueado',
            'public_description' => 'Permite ver horario de pabellones.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-pavilion.store',
            'public_group' => 'Pabellones',
            'public_name' => 'Crear horario',
            'public_description' => 'Permite crear horario disponible de pabellón.'
        ]);

        Permission::create([
            'name' => 'admin.schedule-pavilion.delete',
            'public_group' => 'Pabellones',
            'public_name' => 'Eliminar horario',
            'public_description' => 'Permite eliminar horario de pabellón.'
        ]);

        Permission::create([
            'name' => 'admin.surgeon-team.getAllSurgeonTeams',
            'public_group' => 'Equipo médico',
            'public_name' => 'Listar equipo médico',
            'public_description' => 'Permite ver la lista de equipos médicos.'
        ]);
        Permission::create([
            'name' => 'admin.surgeon-team.updateSurgeonTeam',
            'public_group' => 'Equipo médico',
            'public_name' => 'Actualizar equipo médico',
            'public_description' => 'Permite actualizar equipo médico.'
        ]);

        Permission::create([
            'name' => 'admin.surgeon-team.showSurgeonTeam',
            'public_group' => 'Equipo médico',
            'public_name' => 'Ver equipo médico',
            'public_description' => 'Permite ver equipo médico.'
        ]);

        Permission::create([
            'name' => 'admin.surgeon-team.saveSurgeonTeam',
            'public_group' => 'Equipo médico',
            'public_name' => 'Guardar equipo médico',
            'public_description' => 'Permite guardar equipo médico.'
        ]);

        Permission::create([
            'name' => 'admin.surgeon-team.destroySurgeonTeam',
            'public_group' => 'Equipo médico',
            'public_name' => 'Eliminar equipo médico',
            'public_description' => 'Permite eliminar equipo médico.'
        ]);

        Permission::create([
            'name' => 'admin.discount-surgeon-procedure.getDiscountSurgeonProcedure',
            'public_group' => 'Descuento a cirujano',
            'public_name' => 'Ver descuento',
            'public_description' => 'Permite ver los descuento disponibles por cirujano.'
        ]);

        Permission::create([
            'name' => 'admin.discount-surgeon-procedure.saveDiscountSurgeon',
            'public_group' => 'Descuento a cirujano',
            'public_name' => 'Crear descuento',
            'public_description' => 'Permite crear descuento para cirujano.'
        ]);

        Permission::create([
            'name' => 'admin.discount-surgeon-procedure.editDiscountSurgeonProcedure',
            'public_group' => 'Descuento a cirujano',
            'public_name' => 'Ver descuento',
            'public_description' => 'Permite ver descuento en detalle.'
        ]);

        Permission::create([
            'name' => 'admin.discount-surgeon-procedure.updateDiscountSurgeon',
            'public_group' => 'Descuento a cirujano',
            'public_name' => 'Actualizar descuento',
            'public_description' => 'Permite actualizar descuento en detalle.'
        ]);

        $role->syncPermissions(\Spatie\Permission\Models\Permission::all());

//        $user = App\Models\Admin::first();
//        $user->assignRole('Admin');

        $user = Admin::where('email', 'soporte@innovaweb.cl')->first();
        if($user){
            $user->assignRole('Admin');

        }
    }

}
