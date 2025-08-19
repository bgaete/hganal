<?php

namespace Core\Assistant\Application;

use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use Core\Assistant\Domain\Entities\AssistantEntity;
use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;
use Core\Assistant\Domain\ValueObjects\AssistantEmail;
use Core\Assistant\Domain\ValueObjects\AssistantFirstName;
use Core\Assistant\Domain\ValueObjects\AssistantId;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumber;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumberType;
use Core\Assistant\Domain\ValueObjects\AssistantLastName;
use Core\Assistant\Domain\ValueObjects\AssistantPassword;
use Core\Assistant\Domain\ValueObjects\AssistantPhone;
use Core\Assistant\Domain\ValueObjects\AssistantPhoneCode;
use Core\Assistant\Domain\ValueObjects\AssistantSecondLastName;
use Core\Assistant\Domain\ValueObjects\AssistantSurgeons;
use Core\Shared\Logic\Validations;

class CreateAssistantUseCase
{
    private $repository;

    /**
     * GetAssistantUseCase constructor.
     * @param AssistantRepositoryInterface $repository
     */
    public function __construct(AssistantRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(string $assistantIdNumber,
                             string $assistantIdNumberType,
                             string $assistantFirstName,
                             string $assistantLastName,
                             string $assistantSecondLastName,
                             string $assistantEmail,
                             string $assistantPassword,
                             string $phone_code,
                             string $phone
    ): array
    {
        $idNumber = new AssistantIdNumber($assistantIdNumber);
        $idNumberType = new AssistantIdNumberType($assistantIdNumberType);
        $firstName = new AssistantFirstName($assistantFirstName);
        $lastName = new AssistantLastName($assistantLastName);
        $secondLastName = new AssistantSecondLastName($assistantSecondLastName);
        $email = new AssistantEmail($assistantEmail);
        $surgeons = new AssistantSurgeons(null);
        $password = new AssistantPassword($assistantPassword);
        $phone_code = new AssistantPhoneCode($phone_code);
        $phone = new AssistantPhone($phone);

        $assistant = new AssistantEntity(
            new AssistantId(1),
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $surgeons,
            $password,
            $phone_code,
            $phone
        );

        $validation = new Validations();
        $validationEmail = $validation->validationEmail($assistantEmail);


        if($validationEmail){
            return ['status' => false,
                'message'=>'Correo ya se encuentra registrado.'];
        }
        $hydraRecoveryPassword = new HydraPasswordRegister($firstName->value(), $lastName->value(), $email->value(), $password->value());
        $hydraRecoveryPassword->execute();
        return ['status' => $this->repository->save($assistant),
            'message'=>'Administrador creado exitosamente.'];

    }

}
