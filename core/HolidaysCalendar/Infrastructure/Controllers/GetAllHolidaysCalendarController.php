<?php


namespace Core\HolidaysCalendar\Infrastructure\Controllers;


use Core\HolidaysCalendar\Application\GetAllHolidaysCalendarUseCase;
use Core\HolidaysCalendar\Infrastructure\Repositories\EloquentHolidaysCalendarRepository;

class GetAllHolidaysCalendarController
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

    public function __invoke(): array
    {
        $getAllHolidaysCalendarUseCase = new GetAllHolidaysCalendarUseCase($this->repository);
        $holidaysCalendars = $getAllHolidaysCalendarUseCase->__invoke();

        $data = [];
        foreach ($holidaysCalendars as $holidaysCalendar) {
            $data[] = (object)[
                'name' => $holidaysCalendar->name()->value(),
                'date' => $holidaysCalendar->date()->value()
            ];
        }

        return $data;
    }
}
