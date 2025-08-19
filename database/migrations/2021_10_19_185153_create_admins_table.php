<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAdminsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('first_name', 50);
            $table->string('last_name', 25);
            $table->string('second_last_name', 25)->nullable();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });

        $this->load();
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('admins');
    }

    private function load()
    {
        $a = new App\Models\Admin([
            'first_name' => 'Alejandro',
            'last_name' => 'Isla',
            'second_last_name' => 'Carrasco',
            'email' => 'aisla@innovaweb.cl',
            'password' => bcrypt('admin123'),
        ]);
        $a->save();

        $a = new App\Models\Admin([
            'first_name' => 'Felipe',
            'last_name' => 'Peña',
            'second_last_name' => 'Baum',
            'email' => 'fpenailillo@innovaweb.cl',
            'password' => bcrypt('admin123'),
        ]);

        $a->save();

        $a = new App\Models\Admin([
            'first_name' => 'Juan',
            'last_name' => 'Sepúlveda',
            'second_last_name' => 'Olmos',
            'email' => 'jpablo.sepulveda@clinicahuinganal.cl',
            'password' => bcrypt('1234'),
        ]);

        $a->save();

        $a = new App\Models\Admin([
            'first_name' => 'Germán',
            'last_name' => 'Cerda',
            'second_last_name' => 'Mellíbosky',
            'email' => 'german.cerda@clinicahuinganal.cl',
            'password' => bcrypt('1234'),
        ]);

        $a->save();

        $a = new App\Models\Admin([
            'first_name' => 'Claudia',
            'last_name' => 'Diaz',
            'second_last_name' => 'Garcia',
            'email' => 'claudia.diaz@clinicahuinganal.cl',
            'password' => bcrypt('1234'),
        ]);

        $a->save();

        $a = new App\Models\Admin([
            'first_name' => 'Sylvia',
            'last_name' => 'Avalos',
            'second_last_name' => 'Valenzuela',
            'email' => 'sylvia.avalos@clinicahuinganal.cl',
            'password' => bcrypt('1234'),
        ]);

        $a->save();

    }
}
