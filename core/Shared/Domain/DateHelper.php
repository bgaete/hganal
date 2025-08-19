<?php


namespace Core\Shared\Domain;


class DateHelper
{

    public static function sumTwoHours($timeOne, $timeTwo): string
    {
        return self::sumHours([$timeOne, $timeTwo]);
    }

    public static function sumHours($times): string
    {
        $minutes = 0;
        $seconds = 0;
        // loop thought all the times
        foreach ($times as $time) {
            list($hour, $minute, $seconds) = explode(':', $time);
            $minutes += $hour * 60;
            $minutes += $minute;
            $seconds += $minute/60;
        }

        $hours = floor($minutes / 60);
        $minutes -= $hours * 60;
        $seconds -= $minutes/60;

        // returns the time already formatted
        return sprintf('%02d:%02d:%02d', $hours, $minutes, $seconds);
    }

}
