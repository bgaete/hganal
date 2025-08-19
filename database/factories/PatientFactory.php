<?php

namespace Database\Factories;

use App\Models\Patient;
use Illuminate\Database\Eloquent\Factories\Factory;

class PatientFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Patient::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $id_number_type = ['RUT','PASSPORT','DNI','OTHERS'];

        return [
            'id_number' => $this->faker->bothify('DOCU######??'),
            'id_number_type' => $id_number_type[array_rand($id_number_type)],
            'first_name' => $this->faker->firstName(),
            'last_name' => $this->faker->lastName(),
            'phone_code' => '+'.  $this->faker->numberBetween($min = 10, $max = 999),
            'phone' => $this->faker->numberBetween($min = 10000000, $max = 999999999),
            'birthdate' => $this->faker->dateTimeBetween($startDate = '-110 years', $endDate = 'now', $timezone = null),
        ];
    }
}
