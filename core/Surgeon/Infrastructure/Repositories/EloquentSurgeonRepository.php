<?php


namespace Core\Surgeon\Infrastructure\Repositories;

use App\Http\TempLogic\SchedulesApp;
use App\Models\SurgeonBlock as EloquentSurgeonBlock;
use App\Models\SurgeonTeam as EloquentSurgeonTeam;
use App\Models\DiscountSurgeon as EloquentDiscountSurgeonModel;
use App\Models\Surgeon as EloquentSurgeonModel;
use App\Models\AcademicBackground as EloquentAcademicBackground;
use App\Models\WorkExperience as EloquentWorkExperience;
use Carbon\Carbon;
use Carbon\CarbonPeriod;
use Core\Surgeon\Domain\Entities\AcademicBackgroundEntity;
use Core\Surgeon\Domain\Entities\DiscountProcedureEntity;
use Core\Surgeon\Domain\Entities\SurgeonEntity;
use Core\Surgeon\Domain\Entities\ScheduleBlockEntity;
use Core\Surgeon\Domain\Entities\SurgeonTeamEntity;
use Core\Surgeon\Domain\Entities\WorkExperienceEntity;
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
use Core\Surgeon\Domain\ValueObjects\SurgeonPassword;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhone;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoneCode;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhoto;
use Core\Surgeon\Domain\ValueObjects\SurgeonPhotoUrl;
use Core\Surgeon\Domain\ValueObjects\SurgeonSecondLastName;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PhpParser\Node\Expr\Cast\Object_;

class EloquentSurgeonRepository implements SurgeonRepositoryInterface
{
    private $eloquentSurgeonModel;
    private $eloquentAcademicBackground;
    private $eloquentWorkExperience;
    private $eloquentSurgeonBlock;
    private $eloquentSurgeonTeam;
    private $eloquentDiscountSurgeonModel;

    public function __construct()
    {
        $this->eloquentSurgeonModel = new EloquentSurgeonModel;
        $this->eloquentAcademicBackground = new EloquentAcademicBackground;
        $this->eloquentWorkExperience = new EloquentWorkExperience;
        $this->eloquentSurgeonBlock = new EloquentSurgeonBlock();
        $this->eloquentSurgeonTeam = new EloquentSurgeonTeam();
        $this->eloquentDiscountSurgeonModel = new EloquentDiscountSurgeonModel;
    }

    public function all(): array
    {
        $eloquentSurgeons = $this->eloquentSurgeonModel->all();

        $surgeons = [];
        foreach ($eloquentSurgeons as $surgeon) {
            $surgeons[] = new SurgeonEntity(
                new SurgeonId($surgeon->id),
                new SurgeonIdNumber($surgeon->id_number),
                new SurgeonIdNumberType($surgeon->id_number_type),
                new SurgeonFirstName($surgeon->first_name),
                new SurgeonLastName($surgeon->last_name),
                new SurgeonSecondLastName($surgeon->second_last_name),
                new SurgeonIsBlock($surgeon->is_block),
                new SurgeonEmail($surgeon->email),
                null,
                new SurgeonAddress($surgeon->address),
                new SurgeonPhoneCode($surgeon->phone_code),
                new SurgeonPhone($surgeon->phone),
                new SurgeonBirthdate($surgeon->birthdate),
                new SurgeonPhoto($surgeon->photo ? new UploadedFile(Storage::path($surgeon->photo), $surgeon->photo) : null),
                new SurgeonPhotoUrl($surgeon->photo == null ? null : env('APP_URL') . Storage::url($surgeon->photo)),
            );
        }
        return $surgeons;
    }

    public function find(SurgeonId $surgeonId): ?SurgeonEntity
    {
        $eloquentSurgeon = $this->eloquentSurgeonModel->findOrFail($surgeonId->value());

        return new SurgeonEntity(
            new SurgeonId($eloquentSurgeon->id),
            new SurgeonIdNumber($eloquentSurgeon->id_number),
            new SurgeonIdNumberType($eloquentSurgeon->id_number_type),
            new SurgeonFirstName($eloquentSurgeon->first_name),
            new SurgeonLastName($eloquentSurgeon->last_name),
            new SurgeonSecondLastName($eloquentSurgeon->second_last_name),
            new SurgeonIsBlock($eloquentSurgeon->is_block),
            new SurgeonEmail($eloquentSurgeon->email),
            null,
            new SurgeonAddress($eloquentSurgeon->address),
            new SurgeonPhoneCode($eloquentSurgeon->phone_code),
            new SurgeonPhone($eloquentSurgeon->phone),
            new SurgeonBirthdate($eloquentSurgeon->birthdate),
            new SurgeonPhoto($eloquentSurgeon->photo ? new UploadedFile(Storage::path($eloquentSurgeon->photo), $eloquentSurgeon->photo) : null),
            new SurgeonPhotoUrl($eloquentSurgeon->photo == null ? null : env('APP_URL') . Storage::url($eloquentSurgeon->photo)),
        );
    }

    public function save(SurgeonEntity $surgeon): bool
    {
        $surgeonEloquent = $this->eloquentSurgeonModel;
        $surgeonEloquent->id_number = $surgeon->idNumber()->value();
        $surgeonEloquent->id_number_type = $surgeon->idNumberType()->value();
        $surgeonEloquent->first_name = $surgeon->firstName()->value();
        $surgeonEloquent->last_name = $surgeon->lastName()->value();
        $surgeonEloquent->second_last_name = $surgeon->secondLastName()->value();
        $surgeonEloquent->is_block = $surgeon->isBlock()->value();
        $surgeonEloquent->email = $surgeon->email()->value();
        $surgeonEloquent->password = bcrypt($surgeon->password()->value());
        $surgeonEloquent->address = $surgeon->address()->value();
        $surgeonEloquent->phone_code = $surgeon->phoneCode()->value();
        $surgeonEloquent->phone = $surgeon->phone()->value();
        $surgeonEloquent->birthdate = Carbon::parse($surgeon->birthdate()->value())->format('Y-m-d');;
        if ($surgeon->photo()->value()) {
            $filename = 'photo' . \Str::random('6') . date('Ymdhis') . '.' . $surgeon->photo()->value()->getClientOriginalExtension();
            $surgeonEloquent->photo = $surgeon->photo()->value()->storeAs('public/surgeon/photo', $filename);
        }
        return $surgeonEloquent->save();
    }

    public function update(SurgeonId $surgeonId, SurgeonEntity $surgeon): bool
    {
        $surgeonEloquent = $this->eloquentSurgeonModel->findOrFail($surgeonId->value());

        $surgeonEloquent->id_number = $surgeon->idNumber()->value();
        $surgeonEloquent->id_number_type = $surgeon->idNumberType()->value();
        $surgeonEloquent->first_name = $surgeon->firstName()->value();
        $surgeonEloquent->last_name = $surgeon->lastName()->value();
        $surgeonEloquent->second_last_name = $surgeon->secondLastName()->value();
        $surgeonEloquent->is_block = $surgeon->isBlock()->value();
        $surgeonEloquent->email = $surgeon->email()->value();
        $surgeonEloquent->address = $surgeon->address()->value();
        $surgeonEloquent->phone_code = $surgeon->phoneCode()->value();
        $surgeonEloquent->phone = $surgeon->phone()->value();
        $surgeonEloquent->birthdate = $surgeon->birthdate()->value() && $surgeon->birthdate()->value() != 'null' ? Carbon::parse($surgeon->birthdate()->value())->format('Y-m-d') : null;

        if ($surgeon->photo()->value()) {
            Storage::delete($surgeonEloquent->photo);
            $filename = 'photo' . \Str::random('6') . date('Ymdhis') . '.' . $surgeon->photo()->value()->getClientOriginalExtension();
            $surgeonEloquent->photo = $surgeon->photo()->value()->storeAs('public/surgeon/photo', $filename);
        }

        if ($surgeon->password()) {
            $surgeonEloquent->password = bcrypt($surgeon->password()->value());
        }

        return $surgeonEloquent->save();

    }

    public function delete(SurgeonId $surgeonId): bool
    {
        $surgeonEloquent = $this->eloquentSurgeonModel->findOrFail($surgeonId->value());
        return $surgeonEloquent->delete();
    }

    public function getAllAcademicBackgrounds(SurgeonId $surgeonId): array
    {
        $academicBackgroundEloquent = $this->eloquentAcademicBackground->where('surgeon_id',$surgeonId->value())->get();
        $academicBackgrounds = [];
        foreach ($academicBackgroundEloquent as $academicBackground) {
            $academicBackgrounds[] = new AcademicBackgroundEntity(
                $academicBackground->id,
                $academicBackground->title,
                $academicBackground->institution,
                $academicBackground->start_date,
                $academicBackground->end_date,
                $academicBackground->attached == null ? null : env('APP_URL') . Storage::url($academicBackground->attached),
                $academicBackground->surgeon_id,
            );
        }
        return $academicBackgrounds;
    }

    public function findAcademicBackground(int $id): AcademicBackgroundEntity
    {
        $eloquentAcademicBackground = $this->eloquentAcademicBackground->findOrFail($id);

        return new AcademicBackgroundEntity(
            $eloquentAcademicBackground->id,
            $eloquentAcademicBackground->title,
            $eloquentAcademicBackground->institution,
            $eloquentAcademicBackground->start_date,
            $eloquentAcademicBackground->end_date,
    $eloquentAcademicBackground->attached == null ? null : env('APP_URL') . Storage::url($eloquentAcademicBackground->attached),
            $eloquentAcademicBackground->surgeon_id,
        );
    }

    public function saveAcademicBackground(AcademicBackgroundEntity $academicBackground): bool
    {
        $academicBackgroundEloquent = $this->eloquentAcademicBackground;
        $academicBackgroundEloquent->title = $academicBackground->title();
        $academicBackgroundEloquent->institution = $academicBackground->institution();
        $academicBackgroundEloquent->start_date = Carbon::parse($academicBackground->startDate());
        $academicBackgroundEloquent->end_date = $academicBackground->endDate() ? Carbon::parse($academicBackground->endDate()) : null;
        if ($academicBackground->attached()) {
            $filename = 'academic' . \Str::random('6') . date('Ymdhis') . '.' . $academicBackground->attached()->getClientOriginalExtension();
            $academicBackgroundEloquent->attached = $academicBackground->attached()->storeAs('public/surgeon/academicBackground', $filename);
        }

        $academicBackgroundEloquent->surgeon_id = $academicBackground->surgeonId();
        return $academicBackgroundEloquent->save();
    }

    public function updateAcademicBackground(AcademicBackgroundEntity $academicBackground): bool
    {
        $academicBackgroundEloquent = $this->eloquentAcademicBackground->findOrFail($academicBackground->id());
        $academicBackgroundEloquent->title = $academicBackground->title();
        $academicBackgroundEloquent->institution = $academicBackground->institution();
        $academicBackgroundEloquent->start_date = Carbon::parse($academicBackground->startDate());
        $academicBackgroundEloquent->end_date = $academicBackground->endDate() ? Carbon::parse($academicBackground->endDate()) : null;
        if ($academicBackground->attached()) {
            Storage::delete($academicBackground->attached());
            $filename = 'photo' . \Str::random('6') . date('Ymdhis') . '.' . $academicBackground->attached()->getClientOriginalExtension();
            $academicBackgroundEloquent->attached = $academicBackground->attached()->storeAs('public/surgeon/academicBackground', $filename);
        }

        $academicBackgroundEloquent->surgeon_id = $academicBackground->surgeonId();
        return $academicBackgroundEloquent->save();
    }

    public function deleteAcademicBackground(int $academicBackgroundId): bool
    {
        $eloquentAcademicBackground = $this->eloquentAcademicBackground->findOrFail($academicBackgroundId);
        return $eloquentAcademicBackground->delete();
    }



    public function getAllWorkExperiences(SurgeonId $surgeonId): array
    {
        $workExperienceEloquent = $this->eloquentWorkExperience->where('surgeon_id',$surgeonId->value())->get();
        $workExperiences = [];
        foreach ($workExperienceEloquent as $workExperience) {
            $workExperiences[] = new WorkExperienceEntity(
                $workExperience->id,
                $workExperience->job_title,
                $workExperience->start_date,
                $workExperience->end_date,
                $workExperience->attached,
                $workExperience->surgeon_id,
            );
        }
        return $workExperiences;
    }

    public function findWorkExperience(int $id): WorkExperienceEntity
    {
        $eloquentWorkExperience = $this->eloquentWorkExperience->findOrFail($id);

        return new WorkExperienceEntity(
            $eloquentWorkExperience->id,
            $eloquentWorkExperience->job_title,
            $eloquentWorkExperience->start_date,
            $eloquentWorkExperience->end_date,
            $eloquentWorkExperience->attached,
            $eloquentWorkExperience->surgeon_id,
        );
    }

    public function saveWorkExperience(WorkExperienceEntity $workExperience): bool
    {
        $workExperienceEloquent = $this->eloquentWorkExperience;
        $workExperienceEloquent->job_title = $workExperience->jobTitle();
        $workExperienceEloquent->start_date = Carbon::parse($workExperience->startDate());
        $workExperienceEloquent->end_date = $workExperience->endDate() ? Carbon::parse($workExperience->endDate()) : null;
        if ($workExperience->attached()) {
            $filename = 'academic' . \Str::random('6') . date('Ymdhis') . '.' . $workExperience->attached()->getClientOriginalExtension();
            $workExperienceEloquent->attached = $workExperience->attached()->storeAs('public/surgeon/workExperience', $filename);
        }

        $workExperienceEloquent->surgeon_id = $workExperience->surgeonId();
        return $workExperienceEloquent->save();
    }

    public function updateWorkExperience(WorkExperienceEntity $workExperience): bool
    {
        $workExperienceEloquent = $this->eloquentWorkExperience->findOrFail($workExperience->id());
        $workExperienceEloquent->job_title = $workExperience->jobTitle();
        $workExperienceEloquent->start_date = Carbon::parse($workExperience->startDate());
        $workExperienceEloquent->end_date = $workExperience->endDate() ? Carbon::parse($workExperience->endDate()) : null;
        if ($workExperience->attached()) {
            Storage::delete($workExperience->attached());
            $filename = 'photo' . \Str::random('6') . date('Ymdhis') . '.' . $workExperience->attached()->getClientOriginalExtension();
            $workExperienceEloquent->attached = $workExperience->attached()->storeAs('public/surgeon/workExperience', $filename);
        }

        $workExperienceEloquent->surgeon_id = $workExperience->surgeonId();
        return $workExperienceEloquent->save();
    }

    public function deleteWorkExperience(int $workExperienceId): bool
    {
        $eloquentWorkExperience = $this->eloquentWorkExperience->findOrFail($workExperienceId);
        return $eloquentWorkExperience->delete();
    }

    public function getScheduleBlock(int $surgeonId, int $pavilion_id): array
    {
        $date = Carbon::now();
        $weekStartDate = $date->startOfWeek()->format('Y-m-d H:i:s');
        $weekEndDate = $date->endOfWeek()->format('Y-m-d H:i:s');
        $date_ranges = CarbonPeriod::create($weekStartDate, $weekEndDate);

        $pavilion_ranges = [];
        $pavilion_locked_slots = [];

        foreach ($date_ranges as $date_range) {

            $data = SchedulesApp::getCalendarSurgeonBlock($date_range, $surgeonId, $pavilion_id);

            foreach ($data['pavilion_ranges'] as $pavilion_range) {
                $pavilion_ranges[] = $pavilion_range;
            }

            foreach ($data['pavilion_locked_slots'] as $pavilion_locked_slot) {
                $pavilion_locked_slots[] = $pavilion_locked_slot;
            }
        }
        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' =>$pavilion_locked_slots,
        ];

    }


    public function saveScheduleBlock(ScheduleBlockEntity $scheduleBlock): bool
    {
        $scheduleBlockEloquent = $this->eloquentSurgeonBlock;
        $scheduleBlockEloquent->start_time = $scheduleBlock->getStartTime();
        $scheduleBlockEloquent->end_time = $scheduleBlock->getEndTime();
        $scheduleBlockEloquent->day_of_week = $scheduleBlock->getDayOfWeek();
        $scheduleBlockEloquent->surgeon_id = $scheduleBlock->surgeonId();
        $scheduleBlockEloquent->pavilion_id = $scheduleBlock->pavilionId();

        return $scheduleBlockEloquent->save();
    }

    public function deleteScheduleBlock(int $id): bool
    {
        $scheduleBlockEloquent = $this->eloquentSurgeonBlock->findOrFail($id);
        return $scheduleBlockEloquent->delete();
    }





    public function getAllSurgeonTeams(SurgeonId $surgeonId): array
    {
        $surgeonTeamEloquent = $this->eloquentSurgeonTeam->where('surgeon_id',$surgeonId->value())->get();
        $surgeonTeams = [];
        foreach ($surgeonTeamEloquent as $surgeonTeam) {
            array_push($surgeonTeams, new SurgeonTeamEntity(
                $surgeonTeam->id,
                $surgeonTeam->id_number,
                $surgeonTeam->first_name,
                $surgeonTeam->last_name,
                $surgeonTeam->second_last_name,
                $surgeonTeam->address,
                $surgeonTeam->phone_code,
                $surgeonTeam->phone,
                $surgeonTeam->role,
                $surgeonTeam->surgeon_id,
            ));
        }
        return $surgeonTeams;
    }

    public function findSurgeonTeam(int $id): SurgeonTeamEntity
    {
        $eloquentSurgeonTeam = $this->eloquentSurgeonTeam->findOrFail($id);

        return new SurgeonTeamEntity(
            $eloquentSurgeonTeam->id,
            $eloquentSurgeonTeam->id_number,
            $eloquentSurgeonTeam->first_name,
            $eloquentSurgeonTeam->last_name,
            $eloquentSurgeonTeam->second_last_name,
            $eloquentSurgeonTeam->address,
            $eloquentSurgeonTeam->phone_code,
            $eloquentSurgeonTeam->phone,
            $eloquentSurgeonTeam->role,
            $eloquentSurgeonTeam->surgeon_id,
        );
    }

    public function saveSurgeonTeam(SurgeonTeamEntity $surgeonTeam): bool
    {
        $surgeonTeamEloquent = $this->eloquentSurgeonTeam;
        $surgeonTeamEloquent->id_number = $surgeonTeam->idNumber();
        $surgeonTeamEloquent->first_name = $surgeonTeam->firstName();
        $surgeonTeamEloquent->last_name = $surgeonTeam->lastName();
        $surgeonTeamEloquent->second_last_name = $surgeonTeam->secondLastName();
        $surgeonTeamEloquent->address = $surgeonTeam->address();
        $surgeonTeamEloquent->phone_code = $surgeonTeam->phoneCode();
        $surgeonTeamEloquent->phone = $surgeonTeam->phone();
        $surgeonTeamEloquent->role = $surgeonTeam->role();
        $surgeonTeamEloquent->surgeon_id = $surgeonTeam->surgeonId();

        return $surgeonTeamEloquent->save();
    }

    public function updateSurgeonTeam(SurgeonTeamEntity $surgeonTeam): bool
    {
        $surgeonTeamEloquent = $this->eloquentSurgeonTeam->findOrFail($surgeonTeam->id());
        $surgeonTeamEloquent->id_number = $surgeonTeam->idNumber();
        $surgeonTeamEloquent->first_name = $surgeonTeam->firstName();
        $surgeonTeamEloquent->last_name = $surgeonTeam->lastName();
        $surgeonTeamEloquent->second_last_name = $surgeonTeam->secondLastName();
        $surgeonTeamEloquent->address = $surgeonTeam->address();
        $surgeonTeamEloquent->phone_code = $surgeonTeam->phoneCode();
        $surgeonTeamEloquent->phone = $surgeonTeam->phone();
        $surgeonTeamEloquent->role = $surgeonTeam->role();
        $surgeonTeamEloquent->surgeon_id = $surgeonTeam->surgeonId();

        return $surgeonTeamEloquent->save();
    }

    public function deleteSurgeonTeam(int $surgeonTeamId): bool
    {
        $eloquentSurgeonTeam = $this->eloquentSurgeonTeam->findOrFail($surgeonTeamId);
        return $eloquentSurgeonTeam->delete();
    }

    public function getDiscountSurgeonProcedure(int $surgeonId): array
    {
        $eloquentSurgeon = $this->eloquentSurgeonModel->with('discount_surgeon')->findOrFail($surgeonId);

        $discountProcedures = [];

        foreach ($eloquentSurgeon->discount_surgeon as $discount){

            $discountProcedureEloquent = $this->eloquentDiscountSurgeonModel->with('discount_procedures')->find($discount->id)->discount_procedures;

            $procedures=[];
            foreach ($discountProcedureEloquent as $discountProcedure) {


                $procedures[] = new DiscountProcedureEntity(
                        $discountProcedure->id,
                        $discountProcedure->name,
                        $discountProcedure->code,
                        $discountProcedure->abbreviation
                    );
            }
            $discountProcedures[] = [
                'discount' => $discount,
                'procedures' => $procedures
            ];

        }
        return $discountProcedures;
    }

    public function getAllDiscountProcedure(int $surgeonId): array
    {
        $discountProcedureEloquent = $this->eloquentSurgeonModel->with('discount_procedures')->find($surgeonId)->discount_procedures;

        $discountProcedures = [];
        foreach ($discountProcedureEloquent as $discountProcedure) {
            $discountProcedures[] = new DiscountProcedureEntity(
                $discountProcedure->id,
                $discountProcedure->name,
                $discountProcedure->code,
                $discountProcedure->abbreviation
            );

        }
        return $discountProcedures;
    }



}
