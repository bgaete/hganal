<?php

namespace Tests\Unit;

use App\Models\Surgery;
use Tests\TestCase;

class CombinedSurgeriesTest extends TestCase
{
    /**
     * A basic unit test example.
     *
     * @return void
     */
    public function test_combine_surgeries()
    {
        $array_request_surgeries = [
            [
                'requested_surgeries_id'=>[13,32,2],
                'expected_surgeries_id'=>[43,2]
            ],
            [
                'requested_surgeries_id'=>[13,32,2,31,30],
                'expected_surgeries_id'=>[43,31,30,2]
            ],
            [
                'requested_surgeries_id'=>[13,2],
                'expected_surgeries_id'=>[13,2]
            ],
            [
                'requested_surgeries_id'=>[13,31,30,2],
                'expected_surgeries_id'=>[30,2,42]
            ],
            [
                'requested_surgeries_id'=>[30,2,1,4],
                'expected_surgeries_id'=>[30,2,1,4]
            ],
            [
                'requested_surgeries_id'=>[13,30,40],
                'expected_surgeries_id'=>[41,40]
            ],
            [
                'requested_surgeries_id'=>[],
                'expected_surgeries_id'=>[]
            ],
        ];


        foreach ($array_request_surgeries as $item_request_surgeries){
            $requested_surgeries_id = $item_request_surgeries['requested_surgeries_id'];
            $combined_surgeries = Surgery::whereJsonLength('combined_surgery', '>', 0)->orderBy('price_ambulatory','desc')->orderBy('time_block','desc')->get();

            foreach ($combined_surgeries as $combined_surgery) {
                $combined_surgery_id = $combined_surgery->combined_surgery;
                $intersect_surgery_id = array_intersect($requested_surgeries_id,$combined_surgery_id);
                if(array_diff($combined_surgery_id, $intersect_surgery_id)==[]){
                    $requested_surgeries_id = array_diff($requested_surgeries_id, $intersect_surgery_id);
                    array_push($requested_surgeries_id,$combined_surgery->id);
                }
            }

            if(array_diff($requested_surgeries_id, $item_request_surgeries['expected_surgeries_id'])!=[]){
                var_dump($requested_surgeries_id);
                $this->assertTrue(false);

            }

        }

        $this->assertTrue(true);


    }



}
