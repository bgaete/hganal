<?php

namespace Core\HolidaysCalendar\Application;

use Core\HolidaysCalendar\Domain\Interfaces\HolidaysCalendarRepositoryInterface;

class GetAllHolidaysCalendarUseCase
{
    private $repository;

    /**
     * GetHolidaysCalendarUseCase constructor.
     * @param HolidaysCalendarRepositoryInterface $repository
     */
    public function __construct(HolidaysCalendarRepositoryInterface $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(): array
    {
        return $this->repository->all();
    }

}
