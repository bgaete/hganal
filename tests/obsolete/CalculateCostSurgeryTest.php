<?php

namespace Tests\Unit;

use App\Models\Surgery;
use Tests\TestCase;

class CalculateCostSurgeryTest extends TestCase
{
    /**
     * A basic unit test example.
     *
     * @return void
     */
    public function test_calculate_price_ambulatory()
    {

        //dos procedimientos quirúrgicos
        $surgeries = Surgery::whereIn('id',[19,20])->orderBy('price_ambulatory','desc')
                                                   ->orderBy('time_block','desc')->get();
        $MoreExpensiveSurgeries = $surgeries->first();

        $total_price = 0;
        foreach ($surgeries as $surgery){
            if($surgery->id == $MoreExpensiveSurgeries->id){
                $total_price += $surgery->price_ambulatory;
            }else{
                $total_price += $surgery->price_ambulatory*0.50;
            }
        }

        $this->assertTrue(1600000 == $total_price);

    }

    public function test_calculate_price_three_ambulatory()
    {

        //dos procedimientos quirúrgicos
        $surgeries = Surgery::whereIn('id',[19,20,11])->orderBy('price_ambulatory','desc')
                                                   ->orderBy('time_block','desc')->get();
        $MoreExpensiveSurgeries = $surgeries->first();

        $total_price = 0;
        foreach ($surgeries as $surgery){
            if($surgery->id == $MoreExpensiveSurgeries->id){
                $total_price += $surgery->price_ambulatory;
            }else{
                $total_price += $surgery->price_ambulatory*0.50;
            }
        }

        $this->assertTrue(1900000 == $total_price);

    }

    public function test_calculate_price_individual_room()
    {

        //dos procedimientos quirúrgicos cama individual
        $roomsIndividuals = Surgery::whereIn('id',[20,31])->orderBy('price_individual_room','desc')
                                                          ->orderBy('time_block','desc')->get();
        $MoreExpensiveSurgeries = $roomsIndividuals->first();

        $total_price = 0;
        foreach ($roomsIndividuals as $surgery){
            if($surgery->id == $MoreExpensiveSurgeries->id){
                $total_price += $surgery->price_individual_room;
            }else{
                $total_price += $surgery->price_individual_room*0.50;
            }
        }

        $this->assertTrue(2100000 == $total_price);

    }

    public function test_calculate_price_shared_room()
    {

        //dos procedimientos quirúrgicos cama compartida
        $roomsShareds = Surgery::whereIn('id',[20,31])->orderBy('price_shared_room','desc')
                                                      ->orderBy('time_block','desc')->get();
        $MoreExpensiveSurgeries = $roomsShareds->first();

        $total_price = 0;
        foreach ($roomsShareds as $surgery){
            if($surgery->id == $MoreExpensiveSurgeries->id){
                $total_price += $surgery->price_shared_room;
            }else{
                $total_price += $surgery->price_shared_room*0.50;
            }
        }

        $this->assertTrue(1800000 == $total_price);

    }

    public function test_calculate_price_anesthetist()
    {

        //dos procedimientos quirúrgicos con anestesista
        $anesthetists = Surgery::whereIn('id',[20,31])->orderBy('price_anesthetist','desc')
                                                      ->orderBy('time_block','desc')->get();
        $MoreExpensiveSurgeries = $anesthetists->first();

        $total_price = 0;
        foreach ($anesthetists as $surgery){
            if($surgery->id == $MoreExpensiveSurgeries->id){
                $total_price += $surgery->price_anesthetist;
            }else{
                $total_price += $surgery->price_anesthetist*0.50;
            }
        }

        $this->assertTrue(562500 == $total_price);

    }


}
