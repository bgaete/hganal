<?php

namespace Database\Seeders;

use App\Models\Assistant;
use App\Models\Procedure;
use App\Models\Surgery;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;


class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Permission::firstOrCreate([
            'name' => 'admin.pavilion-table.getByDay'
        ], [
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Tabla de pabellones diaria',
            'public_description' => 'Muestra las reservas agendadas dia.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.pavilion-table.downloadExportDay'
        ], [
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descarga tabla de pabellones diaria',
            'public_description' => 'Descarga las reservas agendadas por dia.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.pavilion-table.downloadExportDay'
        ], [
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descarga tabla de pabellones diaria',
            'public_description' => 'Descarga las reservas agendadas por dia.'
        ]);


        Permission::firstOrCreate([
            'name' => 'admin.pavilion-table.downloadExportDay'
        ], [
            'public_group' => 'Tabla quirúrgica',
            'public_name' => 'Descarga tabla de pabellones diaria',
            'public_description' => 'Descarga las reservas agendadas por dia.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.index'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Listar Insumos',
            'public_description' => 'Permite ver la lista de procedimientos.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.store'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Crear procedimiento',
            'public_description' => 'Permite crear procedimiento'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.create'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Crear procedimiento',
            'public_description' => 'Muestra información necesaria para crear.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.edit'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Obtiene procedimiento a editar',
            'public_description' => 'Permite ver procedimiento a editar.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.show'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Muestra un procedimiento',
            'public_description' => 'Permite ver procedimiento en detalle.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.supplies.update'
        ], [
            'public_group' => 'Insumos',
            'public_name' => 'Actualiza un procedimiento',
            'public_description' => 'Permite actualizar procedimiento.'
        ]);

        Permission::firstOrCreate(['name' => 'assistant.pavilion-reservation', 'public_name' => 'Solicitud de Pabellón', 'guard_name' => 'assistant']);
        Permission::firstOrCreate(['name' => 'assistant.pavilion-budget', 'public_name' => 'Solicitud de Presupuesto', 'guard_name' => 'assistant']);

        $assistants = Assistant::all();

        foreach ($assistants as $assistant) {
            $assistant->givePermissionTo('assistant.pavilion-reservation');
            $assistant->givePermissionTo('assistant.pavilion-budget');
        }


        /////////////////////////////////////////
        // Permissions for Surgery
        /////////////////////////////////////////
        Permission::firstOrCreate([
            'name' => 'admin.patient-roster.index'
        ], [
            'public_group' => 'Planilla Pacientes',
            'public_name' => 'Listar Planilla Pacientes',
            'public_description' => 'Permite ver la lista de planillas de pacientes.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.patient-roster.export-excel'
        ], [
            'public_group' => 'Planilla Pacientes',
            'public_name' => 'Exportar Planilla Pacientes',
            'public_description' => 'Permite exportar la lista de planillas de pacientes.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.patient-roster.export-pdf'
        ], [
            'public_group' => 'Planilla Pacientes',
            'public_name' => 'Exportar Planilla Pacientes',
            'public_description' => 'Permite exportar la lista de planillas de pacientes.'
        ]);



        $admin = \App\Models\Role::findById(1);

        $admin->givePermissionTo('admin.patient-roster.index');
        $admin->givePermissionTo('admin.patient-roster.export-excel');
        $admin->givePermissionTo('admin.patient-roster.export-pdf');

        Permission::firstOrCreate([
            'name' => 'admin.postoperatives.index'
        ], [
            'public_group' => 'Post Operatorio',
            'public_name' => 'Listar post operatorios',
            'public_description' => 'Permite ver la lista de post operatorios.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.postoperatives.discharge',
        ], [
            'public_group' => 'Post Operatorio',
            'public_name' => 'Dar de alta',
            'public_description' => 'Permite dar de alta a un paciente.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.postoperatives.store-adverse-event'
        ], [
            'public_group' => 'Post Operatorio',
            'public_name' => 'Crear evento adverso',
            'public_description' => 'Permite crear un evento adverso.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.postoperatives.update-adverse-event'
        ], [
            'public_group' => 'Post Operatorio',
            'public_name' => 'Editar evento adverso',
            'public_description' => 'Permite editar un evento adverso.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.postoperatives.view-is-discharged'
        ], [
            'public_group' => 'Post Operatorio',
            'public_name' => 'Ver si está dado de alta',
            'public_description' => 'Permite ver si un paciente está dado de alta.'
        ]);

        $admin->givePermissionTo('admin.postoperatives.index');
        $admin->givePermissionTo('admin.postoperatives.discharge');
        $admin->givePermissionTo('admin.postoperatives.store-adverse-event');
        $admin->givePermissionTo('admin.postoperatives.update-adverse-event');
        $admin->givePermissionTo('admin.postoperatives.view-is-discharged');

        // $admins = \App\Models\Admin::all();

        // foreach ($admins as $admin) {
        //     $admin->givePermissionTo('admin.patient-roster.index');
        // }

        // setting-pavilion-request-allowed-months

        Permission::firstOrCreate([
            'name' => 'admin.setting-pavilion-request-allowed-months.index'
        ], [
            'public_group' => 'Meses permitidos para solicitar pabellón',
            'public_name' => 'Listar meses permitidos',
            'public_description' => 'Permite ver la lista de meses permitidos para solicitar pabellón.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.setting-pavilion-request-allowed-months.add-month'
        ], [
            'public_group' => 'Meses permitidos para solicitar pabellón',
            'public_name' => 'Agregar mes permitido',
            'public_description' => 'Permite agregar un mes permitido para solicitar pabellón.'
        ]);

        Permission::firstOrCreate([
            'name' => 'admin.setting-pavilion-request-allowed-months.remove-month'
        ], [
            'public_group' => 'Meses permitidos para solicitar pabellón',
            'public_name' => 'Eliminar mes permitido',
            'public_description' => 'Permite eliminar un mes permitido para solicitar pabellón.'
        ]);

        $admin->givePermissionTo('admin.setting-pavilion-request-allowed-months.index');
        $admin->givePermissionTo('admin.setting-pavilion-request-allowed-months.add-month');
        $admin->givePermissionTo('admin.setting-pavilion-request-allowed-months.remove-month');


        // assistant.quick-scheduling 

        Permission::firstOrCreate([
            'name' => 'assistant.quick-scheduling'
        ], [
            'public_group' => 'Agendamiento rápido',
            'public_name' => 'Agendamiento rápido',
            'public_description' => 'Permite agendar una cirugía de forma rápida.',
            'guard_name' => 'assistant'
        ]);

        Permission::firstOrCreate([
            'name' => 'surgeon.quick-scheduling'
        ], [
            'public_group' => 'Agendamiento rápido',
            'public_name' => 'Agendamiento rápido',
            'public_description' => 'Permite agendar una cirugía de forma rápida.',
            'guard_name' => 'surgeon'
        ]);
        // $assistants = Assistant::all();

        // foreach ($assistants as $assistant) {
        //     $assistant->givePermissionTo('assistant.quick-scheduling');
        // }
    }
}
