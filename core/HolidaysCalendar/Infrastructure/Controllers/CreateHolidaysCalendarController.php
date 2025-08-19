<?php


namespace Core\HolidaysCalendar\Infrastructure\Controllers;


use Core\HolidaysCalendar\Application\CreateHolidaysCalendarUseCase;
use Core\HolidaysCalendar\Infrastructure\Repositories\EloquentHolidaysCalendarRepository;
use Illuminate\Http\UploadedFile;

class CreateHolidaysCalendarController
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

    public function __invoke(string $name,
                             string $date
    ): array
    {

        $createHolidaysCalendarUseCase = new CreateHolidaysCalendarUseCase($this->repository);
        return $createHolidaysCalendarUseCase->__invoke(
            $name,
            $date
        );
    }
}
