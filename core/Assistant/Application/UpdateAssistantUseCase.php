<?php

namespace Core\Assistant\Application;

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

class UpdateAssistantUseCase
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

    public function __invoke(
        int $assistantId,
        string $assistantIdNumber,
        string $assistantIdNumberType,
        string $assistantFirstName,
        string $assistantLastName,
        string $assistantSecondLastName,
        string $assistantEmail,
        string $phone_code,
        string $phone,
        string $assistantPassword = null
    ): bool
    {
        $assistantId = new AssistantId($assistantId);
        $idNumber = new AssistantIdNumber($assistantIdNumber);
        $idNumberType = new AssistantIdNumberType($assistantIdNumberType);
        $firstName = new AssistantFirstName($assistantFirstName);
        $lastName = new AssistantLastName($assistantLastName);
        $secondLastName = new AssistantSecondLastName($assistantSecondLastName);
        $email = new AssistantEmail($assistantEmail);
        $surgeons = new AssistantSurgeons(null);
        $password = $assistantPassword ? new AssistantPassword($assistantPassword) : $assistantPassword;
        $phone_code = new AssistantPhoneCode($phone_code);
        $phone = new AssistantPhone($phone);

        $assistant = new AssistantEntity(
            $assistantId,
            $idNumber,
            $idNumberType,
            $firstName,
            $lastName,
            $secondLastName,
            $email,
            $surgeons,
            $password,
            $phone_code,
            $phone,
        );
        return $this->repository->update($assistantId, $assistant);

    }

}
