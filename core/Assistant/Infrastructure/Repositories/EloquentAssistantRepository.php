<?php

namespace Core\Assistant\Infrastructure\Repositories;

use App\Models\Assistant;
use App\Models\Assistant as EloquentAssistantModel;
use App\Models\Surgeon as EloquentSurgeonModel;
use Core\Assistant\Domain\Entities\AssistantSurgeonEntity;
use Core\Assistant\Domain\Interfaces\AssistantRepositoryInterface;
use Core\Assistant\Domain\ValueObjects\AssistantEmail;
use Core\Assistant\Domain\ValueObjects\AssistantFirstName;
use Core\Assistant\Domain\ValueObjects\AssistantId;
use Core\Assistant\Domain\Entities\AssistantEntity;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumber;
use Core\Assistant\Domain\ValueObjects\AssistantIdNumberType;
use Core\Assistant\Domain\ValueObjects\AssistantLastName;
use Core\Assistant\Domain\ValueObjects\AssistantPassword;
use Core\Assistant\Domain\ValueObjects\AssistantPhone;
use Core\Assistant\Domain\ValueObjects\AssistantPhoneCode;
use Core\Assistant\Domain\ValueObjects\AssistantSecondLastName;
use Core\Assistant\Domain\ValueObjects\AssistantSurgeons;
use Core\Surgeon\Domain\Entities\SurgeonEntity;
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
use Core\Surgeon\Domain\ValueObjects\SurgeonPhone;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhotoUrl;
use Core\Surgeon\Domain\ValueObjects\SurgeonSecondLastName;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class EloquentAssistantRepository implements AssistantRepositoryInterface
{

    private $eloquentAssistantModel;

    public function __construct()
    {
        $this->eloquentAssistantModel = new EloquentAssistantModel;
    }

    public function all(): array
    {
        $eloquentAssistant = $this->eloquentAssistantModel->with('surgeons')->get();

        $assistants = [];

        foreach ($eloquentAssistant as $assistant) {
            $assistants[] = new AssistantEntity(
                new AssistantId($assistant->id),
                new AssistantIdNumber($assistant->id_number),
                new AssistantIdNumberType($assistant->id_number_type),
                new AssistantFirstName($assistant->first_name),
                new AssistantLastName($assistant->last_name),
                new AssistantSecondLastName($assistant->second_last_name),
                new AssistantEmail($assistant->email),
                new AssistantSurgeons($assistant->surgeons),
                null,
                new AssistantPhoneCode($assistant->phone_code),
                new AssistantPhone($assistant->phone)
            );
        }
        return $assistants;
    }

    public function save(AssistantEntity $assistant): bool
    {
        $assistantEloquent = $this->eloquentAssistantModel;
        $assistantEloquent->id_number = $assistant->idNumber()->value();
        $assistantEloquent->id_number_type = $assistant->idNumberType()->value();
        $assistantEloquent->first_name = $assistant->firstName()->value();
        $assistantEloquent->last_name = $assistant->lastName()->value();
        $assistantEloquent->second_last_name = $assistant->secondLastName()->value();
        $assistantEloquent->email = $assistant->email()->value();
        $assistantEloquent->password = bcrypt($assistant->password()->value());
        $assistantEloquent->phone_code = $assistant->phoneCode()->value();
        $assistantEloquent->phone = $assistant->phone()->value();

        return $assistantEloquent->save();
    }

    public function delete(AssistantId $assistantId): bool
    {
        $assistantEloquent = $this->eloquentAssistantModel->findOrFail($assistantId->value());
        return $assistantEloquent->delete();
    }

    public function update(AssistantId $assistantId, AssistantEntity $assistant): bool
    {
        $assistantEloquent = $this->eloquentAssistantModel->findOrFail($assistantId->value());

        $assistantEloquent->id_number = $assistant->idNumber()->value();
        $assistantEloquent->id_number_type = $assistant->idNumberType()->value();
        $assistantEloquent->first_name = $assistant->firstName()->value();
        $assistantEloquent->last_name = $assistant->lastName()->value();
        $assistantEloquent->second_last_name = $assistant->secondLastName()->value();
        $assistantEloquent->email = $assistant->email()->value();
        $assistantEloquent->phone_code = $assistant->phoneCode()->value();
        $assistantEloquent->phone = $assistant->phone()->value();

        if ($assistant->password()) {
            $assistantEloquent->password = bcrypt($assistant->password()->value());
        }

        return $assistantEloquent->save();
    }

    public function find(AssistantId $assistantId): ?AssistantEntity
    {
        $eloquentAssistant = $this->eloquentAssistantModel->findOrFail($assistantId->value());

        return new AssistantEntity(
            new AssistantId($eloquentAssistant->id),
            new AssistantIdNumber($eloquentAssistant->id_number),
            new AssistantIdNumberType($eloquentAssistant->id_number_type),
            new AssistantFirstName($eloquentAssistant->first_name),
            new AssistantLastName($eloquentAssistant->last_name),
            new AssistantSecondLastName($eloquentAssistant->second_last_name),
            new AssistantEmail($eloquentAssistant->email),
            new AssistantSurgeons(null),
            null,
            new AssistantPhoneCode($eloquentAssistant->phone_code),
            new AssistantPhone($eloquentAssistant->phone));
    }

    public function surgeons(AssistantId $assistantId): array
    {
        $eloquentSurgeons = $this->eloquentAssistantModel->with('surgeons')->find($assistantId->value())->surgeons;

        $surgeons = [];
        foreach ($eloquentSurgeons as $surgeon) {
            $surgeons[] = new SurgeonEntity(
                new SurgeonId($surgeon->id),
                new SurgeonIdNumber($surgeon->id_number),
                new SurgeonIdNumberType($surgeon->id_number_type),
                new SurgeonFirstName($surgeon->first_name),
                new SurgeonLastName($surgeon->last_name),
                new SurgeonAcronym($surgeon->acronym),
                new SurgeonSecondLastName($surgeon->second_last_name),
                new SurgeonIsBlock($surgeon->is_block),
                new SurgeonEmail($surgeon->email),
                null,
                new SurgeonAddress($surgeon->address),
                new SurgeonPhoneCode($surgeon->phone_code),
                new SurgeonPhone($surgeon->phone),
                new SurgeonBirthdate($surgeon->birthdate),
                new SurgeonPhoto($surgeon->photo ? new UploadedFile(Storage::path($surgeon->photo), $surgeon->photo) : null),
                new SurgeonPhotoUrl($surgeon->photo == null ? null : env('APP_URL') . Storage::url($surgeon->photo))
            );
        }
        return $surgeons;
    }

    public function saveSurgeon($assistant_id, $surgeon_ids):bool
    {
        $assistantEloquent = $this->eloquentAssistantModel->find($assistant_id);
        $newPivot = $assistantEloquent->surgeons()->sync($surgeon_ids);

        if(!empty($newPivot['attached']) ||!empty($newPivot['detached'])){
            return true;
        }else{
            return false;
        }

    }
}
