<?php


namespace Core\HolidaysCalendar\Infrastructure\Controllers;

use Core\HolidaysCalendar\Application\DeleteHolidaysCalendarUseCase;
use Core\HolidaysCalendar\Infrastructure\Repositories\EloquentHolidaysCalendarRepository;

class DeleteHolidaysCalendarController
{
    private $repository;

    /**
     * GetHolidaysCalendarUseCase constructor.
     * @param EloquentHolidaysCalendarRepository $repository
     */
    public function __construct(EloquentHolidaysCalendarRepository $repository)
    {
        $this->repository = $repository;
    }

    public function __invoke(string $date): bool
    {
        $deleteHolidaysCalendarUseCase = new DeleteHolidaysCalendarUseCase($this->repository);
        return $deleteHolidaysCalendarUseCase->__invoke($date);
    }
}
