<?php

namespace Core\HolidaysCalendar\Application;

use Core\HolidaysCalendar\Domain\Interfaces\HolidaysCalendarRepositoryInterface;
use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarDate;

class DeleteHolidaysCalendarUseCase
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

    public function __invoke(string $date): bool
    {
        $date = new HolidaysCalendarDate($date);

        return $this->repository->delete($date);

    }

}
