<?php

namespace Database\Seeders;
use App\Models\Procedure;
use App\Models\Surgery;
use Illuminate\Database\Seeder;


class SurgerySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $procedures = Procedure::all();
        foreach ($procedures as $procedure){
            if(strpos($procedure->abbreviation, ' + ') === false){
               $surgery = new Surgery();
               $surgery->code = $procedure->code;
               $surgery->name = $procedure->name;
               $surgery->iso = $procedure->abbreviation;
               $surgery->save();
               $surgery->procedures()->attach(array($procedure->id));
            }
        }
        foreach ($procedures as $procedure){

            if(strpos($procedure->abbreviation, ' + ') !== false) {
                $arraySurgery = [];
                foreach (explode("+", $procedure->abbreviation) as $abbreviation){
                    $abbreviation = trim(str_replace('+','', $abbreviation));
                    $surgery = Surgery::where('iso', $abbreviation)->get()->first();
                    if($surgery){
                        array_push($arraySurgery, $surgery->id);
                    }
                }
                $procedure->surgeries()->attach($arraySurgery);
            }
        }
    }
}
