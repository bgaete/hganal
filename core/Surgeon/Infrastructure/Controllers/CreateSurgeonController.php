<?php


namespace Core\Surgeon\Infrastructure\Controllers;


use Core\Surgeon\Application\CreateSurgeonUseCase;
use Core\Surgeon\Infrastructure\Repositories\EloquentSurgeonRepository;
use Illuminate\Http\UploadedFile;

class CreateSurgeonController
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

    public function __invoke(string $idNumber,
                             string $idNumberType,
                             string $firstName,
                             string $lastName,
                             string $acronym,
                             string $secondLastName,
                             bool $isBlock,
                             string $email,
                             string $password,
                             string $address,
                             string $phone_code,
                             string $phone,
                             $photo,
                             string $birthdate
    ): array
    {

        $createSurgeonUseCase = new CreateSurgeonUseCase($this->repository);
        return $createSurgeonUseCase->__invoke(
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $acronym,
            $secondLastName,
            $isBlock,
            $email,
            $password,
            $address,
            $phone_code,
            $phone,
            $photo,
            $birthdate
        );
    }
}
