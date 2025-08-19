<?php

namespace Database\Factories;

use App\Models\SurgeonTeam;
use App\Models\PavilionReservation;
use Illuminate\Database\Eloquent\Factories\Factory;

class SurgeonTeamFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = SurgeonTeam::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $data = ['CIRUJANO', 'ANESTESISTA', 'ARSENALERO'];

        return [
            'first_name' => $this->faker->firstName(),
            'last_name' => $this->faker->lastName(),
            'second_last_name' => $this->faker->lastName(),
            'role' => $data[rand(0, 2)],
            'pavilion_reservation_id' => PavilionReservation::inRandomOrder()->first()->id,
        ];
    }
}
