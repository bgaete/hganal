<?php

namespace Database\Factories;

use App\Models\Procedure;
use App\Models\Room;
use App\Models\Patient;
use App\Models\Pavilion;
use App\Models\PavilionReservation;
use Illuminate\Database\Eloquent\Factories\Factory;

class PavilionReservationFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = PavilionReservation::class;

    /**
     * Define the model's default state.
     *
     * @return array
     */
    public function definition()
    {
        $procedure = Procedure::inRandomOrder()->first();
        $reservation_status = ['CREATED','ACCEPTED','REJECTED','CANCELLED'];

        return [
            'request_date' => $this->faker->dateTime($max = 'now', $timezone = null),
            'start_date' => $this->faker->dateTime($max = 'now', $timezone = null),
            'end_date' => $this->faker->dateTime($max = 'now', $timezone = null),
            'procedure_name' => $procedure->name,
            'procedure_price_rent' => $procedure->price_rent,
            'procedure_price_operation_room_nurse' => $procedure->price_operation_room_nurse,
            'procedure_price_anesthetist' => $procedure->price_anesthetist,
            'procedure_time_block' => $procedure->time_block,
            'bed_days' => $this->faker->numberBetween($min = 0, $max = 3),
            'observation' => $this->faker->text($maxNbChars = 200),
            'allergy' => $this->faker->text($maxNbChars = 200),
            'reservation_status' => $reservation_status[array_rand($reservation_status)],
            'procedure_id' => $procedure->id,
            'pavilion_id' => Pavilion::inRandomOrder()->first()->id,
            'patient_id' => Patient::inRandomOrder()->first()->id,
            'bed_id' => Room::inRandomOrder()->first()->id,
        ];
    }
}
