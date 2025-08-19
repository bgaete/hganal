<?php


namespace Core\Surgeon\Domain\Interfaces;


use Core\Surgeon\Domain\Entities\AcademicBackgroundEntity;
use Core\Surgeon\Domain\Entities\SurgeonEntity;
use Core\Surgeon\Domain\Entities\ScheduleBlockEntity;
use Core\Surgeon\Domain\Entities\SurgeonTeamEntity;
use Core\Surgeon\Domain\Entities\WorkExperienceEntity;
use Core\Surgeon\Domain\ValueObjects\SurgeonId;

interface SurgeonRepositoryInterface
{
    public function all(): array;

    public function find(SurgeonId $surgeonId): ?SurgeonEntity;

    public function save(SurgeonEntity $surgeon): bool;

    public function update(SurgeonId $surgeonId, SurgeonEntity $surgeon): bool;

    public function delete(SurgeonId $surgeonId): bool;

    public function getAllAcademicBackgrounds(SurgeonId $surgeonId);

    public function getScheduleBlock(int $surgeonId, int $pavilion_id);

    public function saveScheduleBlock(ScheduleBlockEntity $scheduleBlock);

    public function deleteScheduleBlock(int $id);

    public function saveAcademicBackground(AcademicBackgroundEntity $academicBackground);

    public function updateAcademicBackground(AcademicBackgroundEntity $academicBackground);

    public function deleteAcademicBackground(int $academicBackgroundId): bool;

    public function findAcademicBackground(int $id);

    public function getAllWorkExperiences(SurgeonId $surgeonId);

    public function saveWorkExperience(WorkExperienceEntity $workExperience);

    public function updateWorkExperience(WorkExperienceEntity $workExperience);

    public function deleteWorkExperience(int $academicBackgroundId): bool;

    public function findWorkExperience(int $id);

    public function getAllSurgeonTeams(SurgeonId $surgeonId);

    public function saveSurgeonTeam(SurgeonTeamEntity $surgeonTeam);

    public function updateSurgeonTeam(SurgeonTeamEntity $surgeonTeam);

    public function deleteSurgeonTeam(int $academicBackgroundId): bool;

    public function findSurgeonTeam(int $id);


}
