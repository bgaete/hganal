<?php

namespace Core\Clinic\Infrastructure\Repositories;

use App\Models\Clinic as EloquentClinicModel;
use Core\Clinic\Domain\Interfaces\ClinicRepositoryInterface;
use Core\Clinic\Domain\Entities\Clinic;

class EloquentClinicRepository implements ClinicRepositoryInterface
{
    private $eloquentClinicModel;

    public function __construct()
    {
        $this->eloquentClinicModel = new EloquentClinicModel();
    }

    public function getClinics(): array
    {
        $clinicsEloquent = $this->eloquentClinicModel->all();
        $clinics = [];

        foreach ($clinicsEloquent as $clinicEloquent) {
            $clinics[] = new Clinic(
                $clinicEloquent->id,
                $clinicEloquent->name,
                $clinicEloquent->address ?? '-',
                $clinicEloquent->color ?? '#FFFFFF',
                $clinicEloquent->abreviation ?? '-',
                $clinicEloquent->phone ?? '-',
                $clinicEloquent->email ?? '-'
            );
        }

        return $clinics;
    }

    public function saveClinic($name, $address, $color, $abreviation, $phone, $email): bool
    {
        $clinic = new EloquentClinicModel();
        $clinic->name = $name;
        $clinic->address = $address;
        $clinic->color = $color;
        $clinic->abreviation = $abreviation;
        $clinic->phone = $phone;
        $clinic->email = $email;

        return $clinic->save();
    }

    public function updateClinic($clinic_id, $name, $address, $color, $abreviation, $phone, $email): bool
    {
        $clinic = $this->eloquentClinicModel->find($clinic_id);

        if (!$clinic) {
            return false;
        }

        $clinic->name = $name;
        $clinic->address = $address;
        $clinic->color = $color;
        $clinic->abreviation = $abreviation;
        $clinic->phone = $phone;
        $clinic->email = $email;

        return $clinic->save();
    }

    public function deleteClinic($clinic_id): bool
    {
        $clinic = $this->eloquentClinicModel->find($clinic_id);

        if (!$clinic) {
            return false;
        }

        return $clinic->delete();
    }

    public function showClinic($id)
    {
        var_dump($id);
        return $this->eloquentClinicModel::where($id);
    }
    

    public function getClinicByPavilion($pavilion_id)
    {
        $pavilion = $this->eloquentClinicModel->where('clinic_id',$pavilion_id);

        return $pavilion ? $pavilion->clinic : null;
    }

    public function getPavilionByClinic($clinic_id)
    {
        $clinic = $this->eloquentClinicModel->find($clinic_id);

        return $clinic ? $clinic->pavilions : null;
    }

    public function getClinicByUser($user_id)
    {
        return $this->eloquentClinicModel->where('user_id', $user_id)->get();
    }

    public function getClinicByUserAndPavilion($user_id, $pavilion_id)
    {
        return $this->eloquentClinicModel
            ->where('user_id', $user_id)
            ->whereHas('pavilions', function ($query) use ($pavilion_id) {
                $query->where('id', $pavilion_id);
            })->get();
    }

    public function getClinicByUserAndPavilionAndClinic($user_id, $pavilion_id, $clinic_id)
    {
        return $this->eloquentClinicModel
            ->where('user_id', $user_id)
            ->whereHas('pavilions', function ($query) use ($pavilion_id) {
                $query->where('id', $pavilion_id);
            })
            ->where('id', $clinic_id)
            ->get();
    }
}