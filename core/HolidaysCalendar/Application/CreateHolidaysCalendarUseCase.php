<?php

namespace Core\HolidaysCalendar\Application;

use Core\HolidaysCalendar\Domain\Entities\HolidaysCalendarEntity;
use Core\HolidaysCalendar\Domain\Interfaces\HolidaysCalendarRepositoryInterface;
use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarDate;
use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarName;

class CreateHolidaysCalendarUseCase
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

    public function __invoke(string $name,
                             string $date
    ): array
    {
        $name = new HolidaysCalendarName($name);
        $date = new HolidaysCalendarDate($date);

        $holidaysCalendar = new HolidaysCalendarEntity(
            $name,
            $date
        );

        return ['status' => $this->repository->save($holidaysCalendar),
            'message'=>'Feriado creado exitosamente.'];

    }
}
