<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\SurgeonEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;
use Core\Surgeon\Domain\ValueObjects\SurgeonAddress;
use Core\Surgeon\Domain\ValueObjects\SurgeonBirthdate;
use Core\Surgeon\Domain\ValueObjects\SurgeonEmail;
use Core\Surgeon\Domain\ValueObjects\SurgeonFirstName;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumber;
use Core\Surgeon\Domain\ValueObjects\SurgeonIdNumberType;
use Core\Surgeon\Domain\ValueObjects\SurgeonIsBlock;
use Core\Surgeon\Domain\ValueObjects\SurgeonLastName;
use Core\Surgeon\Domain\ValueObjects\SurgeonAcronym;
use Core\Surgeon\Domain\ValueObjects\SurgeonPassword;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhone;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonSecondLastName;

class UpdateSurgeonUseCase
{
    private $repository;

    /**
     * GetSurgeonUseCase constructor.
     * @param SurgeonRepositoryInterface $repository
     */
    public function __construct(SurgeonRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(
        int $surgeonId,
        string $surgeonIdNumber,
        string $surgeonIdNumberType,
        string $surgeonFirstName,
        string $surgeonLastName,
        string $surgeonAcronym,
        string $surgeonSecondLastName,
        bool $surgeonIsBlock,
        string $surgeonEmail,
        string $address,
        string $phone_code,
        string $phone,
        $photo,
        string $birthdate,
        string $surgeonPassword = null
    ): bool
    {
        $surgeonId = new SurgeonId($surgeonId);
        $idNumber = new SurgeonIdNumber($surgeonIdNumber);
        $idNumberType = new SurgeonIdNumberType($surgeonIdNumberType);
        $firstName = new SurgeonFirstName($surgeonFirstName);
        $lastName = new SurgeonLastName($surgeonLastName);
        $acronym = new SurgeonAcronym($surgeonAcronym);
        $secondLastName = new SurgeonSecondLastName($surgeonSecondLastName);
        $isBlock = new SurgeonIsBlock($surgeonIsBlock);
        $email = new SurgeonEmail($surgeonEmail);
        $password = $surgeonPassword ? new SurgeonPassword($surgeonPassword) : $surgeonPassword;
        $address = new SurgeonAddress($address);
        $phone_code = new SurgeonPhoneCode($phone_code);
        $phone = new SurgeonPhone($phone);
        $photo = new SurgeonPhoto($photo);
        $birthdate = new SurgeonBirthdate($birthdate);

        $surgeon = new SurgeonEntity(
            $surgeonId,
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
            $birthdate,
            $photo
        );
        return $this->repository->update($surgeonId, $surgeon);

    }

}
