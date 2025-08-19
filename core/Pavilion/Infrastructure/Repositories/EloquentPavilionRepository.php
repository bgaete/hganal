<?php


namespace Core\Pavilion\Infrastructure\Repositories;


use App\Models\Pavilion as EloquentPavilionModel;
use Core\Pavilion\Domain\Interfaces\PavilionRepositoryInterface;
use Core\Pavilion\Domain\Entities\Pavilion;


class EloquentPavilionRepository implements PavilionRepositoryInterface
{
    private $eloquentPavilionModel;

    public function __construct()
    {
        $this->eloquentPavilionModel = new EloquentPavilionModel;
    }

    public function getPavilions(): array
    {
        $pavilionsEloquent = $this->eloquentPavilionModel->all();
        $pavilions = [];
        foreach ($pavilionsEloquent as $pavilion) {
            array_push($pavilions, new Pavilion(
                $pavilion->id,
                $pavilion->code,
                $pavilion->name,
                $pavilion->description,
                $pavilion->is_active,
                $pavilion->clinic_id
            ));
        }
        return $pavilions;
    }

    public function savePavilion($code, $name, $description, $clinic_id): bool
    {
        $pavilion = $this->eloquentPavilionModel;
        $pavilion->code = $code;
        $pavilion->name = $name;
        $pavilion->description = $description;
        $pavilion->clinic_id = $clinic_id;
        return $pavilion->save();
    }

    public function updatePavilion($pavilion_id,$code, $name, $description, $clinic_id): bool
    {
        $pavilion = $this->eloquentPavilionModel->find($pavilion_id);
        if(!$pavilion){
            return false;
        }
        $pavilion->code = $code;
        $pavilion->name = $name;
        $pavilion->description = $description;
        $pavilion->clinic_id = $clinic_id;
        return $pavilion->save();
    }

    public function showPavilion($pavilion_id)
    {
        return $this->eloquentPavilionModel->with(['pavilion_reservations.pavilion','pavilion_reservations.surgeon','pavilion_reservations.patient'])->find($pavilion_id);
    }

    public function getPavilionByClinic($clinic_id)
    {
        return $this->eloquentPavilionModel->where('clinic_id', $clinic_id)->get();
    }

    public function getClinicByPavilion($pavilion_id)
    {
        return $this->eloquentPavilionModel->find($pavilion_id)->clinic;
    }

    public function getClinicColorByPavilion($pavilion_id)
    {
        return $this->eloquentPavilionModel->find($pavilion_id)->clinic->color;
    }

    public function deletePavilion($pavilion_id): Pavilion
    {
        $pavilion = $this->eloquentPavilionModel->find($pavilion_id);
        return $pavilion->delete();
    }
}
