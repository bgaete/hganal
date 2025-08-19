<?php


namespace Core\Surgeon\Application;


use App\Packages\Hydra\Actions\Auth\HydraPasswordRegister;
use Core\Shared\Logic\Validations;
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
use Illuminate\Http\UploadedFile;

class CreateSurgeonUseCase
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

    public function __invoke(string $surgeonIdNumber,
                             string $surgeonIdNumberType,
                             string $surgeonFirstName,
                             string $surgeonLastName,
                             string $acronym,
                             string $surgeonSecondLastName,
                             bool $surgeonIsBlock,
                             string $surgeonEmail,
                             string $surgeonPassword,
                             string $address,
                             string $phone_code,
                             string $phone,
                             $photo,
                             string $birthdate
    ): array
    {
        $idNumber = new SurgeonIdNumber($surgeonIdNumber);
        $idNumberType = new SurgeonIdNumberType($surgeonIdNumberType);
        $firstName = new SurgeonFirstName($surgeonFirstName);
        $lastName = new SurgeonLastName($surgeonLastName);
        $acronym = new SurgeonAcronym($acronym);
        $secondLastName = new SurgeonSecondLastName($surgeonSecondLastName);
        $isBlock = new SurgeonIsBlock($surgeonIsBlock);
        $email = new SurgeonEmail($surgeonEmail);
        $password = new SurgeonPassword($surgeonPassword);
        $address = new SurgeonAddress($address);
        $phone_code = new SurgeonPhoneCode($phone_code);
        $phone = new SurgeonPhone($phone);
        $photo = new SurgeonPhoto($photo);
        $birthdate = new SurgeonBirthdate($birthdate);

        $surgeon = new SurgeonEntity(
            new SurgeonId(1),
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

        $validation = new Validations();
        $validationEmail = $validation->validationEmail($surgeonEmail);

        if($validationEmail){
            return ['status' => false,
                'message'=>'Correo ya se encuentra registrado.'];
        }
        $hydraRecoveryPassword = new HydraPasswordRegister($firstName->value(), $lastName->value(), $email->value(), $password->value());
        $hydraRecoveryPassword->execute();
        return ['status' => $this->repository->save($surgeon),
            'message'=>'Cirujano creado exitosamente.'];


    }

}
