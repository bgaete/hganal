<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\UpdateSurgeonUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;

class UpdateSurgeonController
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param EloquentSurgeonRepository $repository
     */
    public function __construct(EloquentSurgeonRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(int $id,
                             string $idNumber,
                             string $idNumberType,
                             string $firstName,
                             string $lastName,
                             string $acronym,
                             string $secondLastName,
                             bool $isBlock,
                             string $email,
                             string $address,
                             string $phone_code,
                             string $phone,
                             $photo,
                             string $birthdate,
                             string $password = null
    ): bool
    {
        $updateSurgeonUseCase = new UpdateSurgeonUseCase($this->repository);
        return $updateSurgeonUseCase->__invoke(
            $id,
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $acronym,
            $secondLastName,
            $isBlock,
            $email,
            $address,
            $phone_code,
            $phone,
            $photo,
            $birthdate,
            $password
        );
    }
}
