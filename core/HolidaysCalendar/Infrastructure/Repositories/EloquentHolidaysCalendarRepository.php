<?php

namespace Core\HolidaysCalendar\Infrastructure\Repositories;

use App\Http\TempLogic\SchedulesApp;

use App\Models\HolidaysCalendar as EloquentHolidaysCalendarModel;
use Carbon\Carbon;
use Carbon\CarbonPeriod;

use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarDate;
use Core\HolidaysCalendar\Domain\ValueObjects\HolidaysCalendarName;
use Core\HolidaysCalendar\Domain\Entities\HolidaysCalendarEntity;
use Core\HolidaysCalendar\Domain\Interfaces\HolidaysCalendarRepositoryInterface;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class EloquentHolidaysCalendarRepository implements HolidaysCalendarRepositoryInterface
{
    private $eloquentHolidaysCalendarModel;

    public function __construct()
    {
        $this->eloquentHolidaysCalendarModel = new EloquentHolidaysCalendarModel;
    }

    public function all(): array
    {
        $eloquentHolidaysCalendars = $this->eloquentHolidaysCalendarModel->all();

        $holidaysCalendars = [];
        foreach ($eloquentHolidaysCalendars as $holidaysCalendar) {
            $holidaysCalendars[] = new HolidaysCalendarEntity(
                    new HolidaysCalendarName($holidaysCalendar->name),
                    new HolidaysCalendarDate($holidaysCalendar->date)
            );
        }
        return $holidaysCalendars;
    }

    public function find(HolidaysCalendarDate $date): ?HolidaysCalendarEntity
    {
        $eloquentHolidaysCalendar = $this->eloquentHolidaysCalendarModel->findOrFail($date->value());

        return new HolidaysCalendarEntity(
            new HolidaysCalendarName($eloquentHolidaysCalendar->name),
            new HolidaysCalendarDate($eloquentHolidaysCalendar->date)
        );
    }

    public function save(HolidaysCalendarEntity $holidaysCalendar): bool
    {
        $holidaysCalendarEloquent = $this->eloquentHolidaysCalendarModel;
        $holidaysCalendarEloquent->name = $holidaysCalendar->name()->value();
        $holidaysCalendarEloquent->date = $holidaysCalendar->date()->value();
        return $holidaysCalendarEloquent->save();
    }


    public function delete(HolidaysCalendarDate $date): bool
    {
        $holidaysCalendarEloquent = $this->eloquentHolidaysCalendarModel->findOrFail($date->value());

        return $holidaysCalendarEloquent->delete();
    }


}
