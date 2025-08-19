<?php

namespace Database\Factories;

use App\Models\Pavilion;
use Illuminate\Database\Eloquent\Factories\Factory;

class PavilionFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Pavilion::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        return [
            'code' => strtoupper($this->faker->bothify('PA##??')) ,
            'name' => $this->faker->lastName,
            'description' => $this->faker->text($maxNbChars = 100),
        ];
    }
}
