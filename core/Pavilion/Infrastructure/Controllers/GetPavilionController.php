<?php


namespace Core\Pavilion\Infrastructure\Controllers;




use Core\Pavilion\Infrastructure\Repositories\EloquentPavilionRepository;
use Core\Pavilion\Application\GetPavilionUseCase;

class GetPavilionController
{
    private $repository;

    public function __construct(EloquentPavilionRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        $getAllPavilionUseCase = new GetPavilionUseCase($this->repository);
        $pavilions = $getAllPavilionUseCase->__invoke();

        $data = [];
        foreach ($pavilions as $pavilion) {
            array_push($data ,  (object)[
                'id' => $pavilion->getId(),
                'code' => $pavilion->getCode(),
                'name' => $pavilion->getName(),
                'description' => $pavilion->getDescription(),
            ]);
        }

        return $data;
    }
}
