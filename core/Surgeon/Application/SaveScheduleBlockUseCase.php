<?php


namespace Core\Surgeon\Application;


use Core\Surgeon\Domain\Entities\ScheduleBlockEntity;
use Core\Surgeon\Domain\Interfaces\SurgeonRepositoryInterface;


class SaveScheduleBlockUseCase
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

    public function __invoke(int $surgeon_id,
                             int $pavilion_id,
                             string $start_date,
                             string $end_date
    )
    {
        $scheduleBlock = new ScheduleBlockEntity(
            1,
            $surgeon_id,
            $pavilion_id,
            $start_date,
            $end_date,
        );

        return $this->repository->saveScheduleBlock($scheduleBlock);

    }

}
