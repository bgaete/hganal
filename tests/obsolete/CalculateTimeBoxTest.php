<?php

namespace Tests\Unit;

use App\Models\Surgery;
use Core\Shared\Domain\DateHelper;
use Tests\TestCase;

class CalculateTimeBoxTest extends TestCase
{
    public function test_calculate_time_box()
    {
        $surgeries_ids = [1, 2, 3];

        $surgeries = Surgery::whereIn('id', $surgeries_ids)->orderBy('time_block', 'desc')->get();
        $hours = [];
        $new_surgeries = [];

        foreach ($surgeries as $index => $surgery){

            if ($index > 0) {
                $surgery->time_block = date('H:i:s', strtotime($surgery->time_block));
            }

            array_push($hours, $surgery->time_block);
            array_push($new_surgeries, $surgery);
        }

        $this->assertEquals('04:30:00', DateHelper::sumHours($hours));

    }
}
