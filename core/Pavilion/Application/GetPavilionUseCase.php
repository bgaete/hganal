<?php


namespace Core\Pavilion\Application;


use Core\Pavilion\Domain\Interfaces\PavilionRepositoryInterface;
use Core\Pavilion\Domain\ValueObjects\PavilionStartDatetimeReservation;


class GetPavilionUseCase
{
    private $repository;

    /**
     * GetPavilionUseCase constructor.
     * @param PavilionRepositoryInterface $repository
     */
    public function __construct(PavilionRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        return $this->repository->getPavilions();

    }

}
