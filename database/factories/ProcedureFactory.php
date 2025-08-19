<?php

namespace Database\Factories;

use App\Models\Procedure;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProcedureFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Procedure::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $hours = '0' . rand(1, 6);
        $minutes = rand(0, 1) ? '00' : '30';

        return [
            'name' => $this->faker->text($maxNbChars = 40),
            'price_rent' => $this->faker->numberBetween($min = 15, $max = 90) * 10000,
            'price_operation_room_nurse' => $this->faker->numberBetween($min = 25, $max = 70) * 1000,
            'price_anesthetist' => $this->faker->numberBetween($min = 25, $max = 70) * 1000,
            'time_block' => "{$hours}:{$minutes}",
        ];
    }
}
