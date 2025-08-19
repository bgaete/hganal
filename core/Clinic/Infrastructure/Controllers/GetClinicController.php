<?php


namespace Core\Clinic\Infrastructure\Controllers;




use Core\Clinic\Infrastructure\Repositories\EloquentClinicRepository;
use Core\Clinic\Application\GetClinicUseCase;

class GetClinicController
{
    private $repository;

    public function __construct(EloquentClinicRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        $getAllClinicUseCase = new GetClinicUseCase($this->repository);
        $clincs = $getAllClinicUseCase->__invoke();

        $data = [];
        foreach ($clincs as $clinic) {
            array_push($data ,  (object)[
                'id' => $clinic->getId(),
                'name' => $clinic->getName(),
                'address' => $clinic->getAddress(),
                'color' => $clinic->getColor(),
                'abreviation' => $clinic->getAbreviation(),
                'phone' => $clinic->getPhone(),
                'email' => $clinic->getEmail()
            ]);
        }

        return $data;
    }
}
