<?php

namespace Core\SurgeonAssistant\Infrastructure\Repositories;

use App\Models\Surgeon as EloquentSurgeonModel;
use App\Models\Assistant as EloquentAssistantModel;
use Core\SurgeonAssistant\Domain\Interfaces\SurgeonAssistantRepositoryInterface;

class EloquentSurgeonAssistantRepository implements SurgeonAssistantRepositoryInterface
{
    private $eloquentSurgeonModel;
    private $eloquentAssistantModel;

    public function __construct()
    {
        $this->eloquentSurgeonModel = new EloquentSurgeonModel;
        $this->eloquentAssistantModel = new EloquentAssistantModel;
    }

    public function getSurgeonWithoutAssistant():array
    {
        $eloquentSurgeons = $this->eloquentSurgeonModel->all();

        $surgeons = [];

        foreach ($eloquentSurgeons as $item){
            $surgeons[]= $item;
        }

        return $surgeons;
    }


}
