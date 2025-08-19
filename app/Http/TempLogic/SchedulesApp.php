<?php


namespace App\Http\TempLogic;


use App\Models\HolidaysCalendar;
use App\Models\Pavilion;
use App\Models\PavilionReservation;
use App\Models\PavilionSchedule;
use App\Models\SurgeonBlock;
use Carbon\Carbon;

class SchedulesApp
{

    public static function getByDateReservation($date, $pavilion_ids, $surgeon_id, $request_type = 'public'): array
    {
        //      $request_type = 'public'; // public
        $date = Carbon::parse($date)->format('Y-m-d');
        $day_of_week = Carbon::parse($date)->dayOfWeek;
        $blocks = SurgeonBlock::where('surgeon_id', $surgeon_id)->where('day_of_week', $day_of_week)->get();

        $pavilion_ranges = $blocks->map(function ($block) use ($date, $day_of_week) {

            $start_time_final = null;
            $end_time_final = null;

            $pavilion_ranges = PavilionSchedule::where('pavilion_id', $block->pavilion_id)->where('day_of_week', $day_of_week)
                ->get();

            $start_time_block = Carbon::parse($date . ' ' . $block->start_time);
            $end_time_block = Carbon::parse($date . ' ' . $block->end_time);

            foreach ($pavilion_ranges as $pavilion_schedule) {
                $start_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->start_time);
                $end_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->end_time);

                if ($start_time_block->between($start_time_final, $end_time_final)) {
                    if ($start_time_block->gt($start_time_final)) {
                        $start_time_final = $start_time_block;
                    }
                }

                if ($end_time_block->between($start_time_final, $end_time_final)) {
                    if ($end_time_block->lt($end_time_final)) {
                        $end_time_final = $end_time_block;
                    }
                }
            }

            //            if(!$start_time_final){
            //                $start_time_final = $start_time_pavilion;
            //            }
            //
            //            if(!$end_time_final){
            //                $end_time_final = $end_time_pavilion;
            //            }

            if (!$start_time_final || !$end_time_final) {
                return false;
            }

            return [
                'title' => "",
                'pavilion_id' => $block->pavilion_id,
                'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                'editable' => false,
                'surgery_info' => [],
                'groupId' => 'holiday',
                'display' => 'inverse-background', // optional
                'textColor' => 'black', // optional
                'backgroundColor' => '#eff2f7', // optional
                'eventOverlap' => false,
                'surgery_teams' => []
            ];
        })->reject(function ($value) {
            return $value === false;
        });
        ;


        $holiday_calendar = HolidaysCalendar::whereDate('date', $date)->first();
        if ($holiday_calendar) {
            $pavilion_locked_slots = [
                [
                    'title' => "Feriado - {$holiday_calendar->name}",
                    'start' => $date . ' 00:00:00',
                    'end' => $date . ' 23:59:59',
                    'editable' => false,
                    'surgery_info' => [],
                    'groupId' => 'holiday',
                    //                        'display' => 'background', // optional
                    'textColor' => 'black', // optional
                    'backgroundColor' => '#ffb38e', // optional
                    'eventOverlap' => false,
                    'surgery_teams' => []
                ]
            ];
        } else {

            $pavilion_reservations = PavilionReservation::with('patient', 'surgeon')->whereIn('pavilion_id', $pavilion_ids)->whereDate('start_date', $date)->whereIn('reservation_status', ['CREATED', 'ACCEPTED'])->get();


            $pavilion_locked_slots = $pavilion_reservations->map(function ($pavilion_reservation) use ($request_type, $date) {

                return [
                    'title' => $request_type == 'public' ? 'No disponible' : 'Su reserva',
                    'start' => $date . ' ' . Carbon::parse($pavilion_reservation->start_date)->format('H:i:s'),
                    'end' => $date . ' ' . Carbon::parse($pavilion_reservation->end_date)->format('H:i:s'),
                    'editable' => false,
                    'patient' => $pavilion_reservation->patient,
                    'surgeon' => $pavilion_reservation->surgeon,
                    'type' => 'busy',
                    'display' => 'background', // optional
                    'textColor' => 'black', // optional
                    'backgroundColor' => '#ff8e8e', // optional
                    'eventOverlap' => false,
                    'surgery_info' => [],
                    'surgery_teams' => $request_type == 'public' ? [] : [],
                ];
            });
        }

        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ];
    }

    public static function getCalendarSurgeonBlock($date, $surgeonId, $pavilion_id): array
    {
        $date = Carbon::parse($date)->format('Y-m-d');
        $day_of_week = Carbon::parse($date)->dayOfWeek;
        $blocks = SurgeonBlock::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)->get();

        $pavilion_ranges = PavilionSchedule::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)
            ->get();



        $pavilion_ranges = $pavilion_ranges->map(function ($pavilion_schedule) use ($date, $pavilion_id) {


            $start_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->start_time);
            $end_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->end_time);

            return [
                'block_id' => null,
                'surgeon_id' => null,
                'title' => "",
                'pavilion_id' => $pavilion_id,
                'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                'editable' => false,
                'surgery_info' => [],
                'groupId' => 'available',
                'display' => 'inverse-background', // optional
                'textColor' => 'black', // optional
                'backgroundColor' => '#eff2f7', // optional
                'eventOverlap' => false,
                'surgery_teams' => []
            ];
        });


        $pavilion_locked_slots = $blocks->map(function ($block) use ($date, $pavilion_id, $surgeonId) {


            $start_time_final = Carbon::parse($date . ' ' . $block->start_time);
            $end_time_final = Carbon::parse($date . ' ' . $block->end_time);

            return [
                'block_id' => $block->id,
                'surgeon_id' => $block->surgeon_id,
                'title' => "Horario Medico",
                'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                'editable' => false,
                'surgery_info' => [],
                'groupId' => 'locked',
                //                    'display' => 'background', // optional
                'textColor' => 'black', // optional
                'backgroundColor' => $surgeonId === $block->surgeon_id ? '#00BBB7' : '#ff8e8e', // optional
                'eventOverlap' => false,
                'surgery_teams' => []
            ];
        });



        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ];
    }

    public static function getCalendarPavilion($pavilion_id, $date): array
    {
        $date = Carbon::parse($date)->format('Y-m-d');
        $day_of_week = Carbon::parse($date)->dayOfWeek;

        $pavilion_locked_slots = PavilionSchedule::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)
            ->get();

        $pavilion_locked_slots = $pavilion_locked_slots->map(function ($pavilion_schedule) use ($date, $pavilion_id) {


            $start_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->start_time);
            $end_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->end_time);

            return [
                'title' => "Horario pabellón",
                'pavilion_id' => $pavilion_id,
                'pavilion_schedule_id' => $pavilion_schedule->id,
                'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                'editable' => false,
                'surgery_info' => [],
                'groupId' => 'locked',
                //                'display' => 'inverse-background', // optional
                'textColor' => 'black', // optional
                'backgroundColor' => '#ff8e8e', // optional
                'eventOverlap' => false,
                'surgery_teams' => []
            ];
        });



        return [
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ];
    }


    public static function getPavilionNotAvailable($id, $date, $pavilion_id, $surgeon_id = -1): array
    {
        $date = Carbon::parse($date)->format('Y-m-d');

        $day_of_week = Carbon::parse($date)->dayOfWeek;
        $blocks = SurgeonBlock::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)->get();

        $pavilion_ranges = PavilionSchedule::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)
            ->get();


        $pavilion_ranges = $pavilion_ranges->map(function ($pavilion_schedule) use ($date, $pavilion_id) {


            $start_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->start_time);
            $end_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->end_time);

            return [
                'id' => uniqid("schedule", true),
                'resourceId' => $pavilion_id,
                'reservation_id' => null,
                'title' => "",
                'pavilion_id' => $pavilion_schedule->pavilion_id,
                'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                'selectable' => true,
                'editable' => true,
                'surgery_info' => [],
                'groupId' => 'available',
                'display' => 'inverse-background', // optional
                'textColor' => 'black', // optional
                'backgroundColor' => '#eff2f7', // optional
                'overlap' => true,
                'surgery_teams' => []
            ];
        });

        $holiday_calendar = HolidaysCalendar::whereDate('date', $date)->first();

        if ($holiday_calendar) {
            $pavilion_locked_slots = [
                [
                    'display' => '',
                    'id' => uniqid("schedule", true),
                    'resourceId' => $pavilion_id,
                    'reservation_id' => null,
                    'title' => "Feriado - {$holiday_calendar->name}",
                    'start' => $date . ' 00:00:00',
                    'end' => $date . ' 23:59:59',
                    'selectable' => false,
                    'editable' => false,
                    'surgery_info' => [],
                    'groupId' => 'locked',
                    'typeLock' => 'holyday',
                    //                    'display' => 'background', // optional
                    'textColor' => 'black', // optional
                    'backgroundColor' => '#ffb38e', // optional
                    'overlap' => false,
                    'surgery_teams' => []
                ]
            ];
        } else {

            $pavilion_locked_slots = [];
            if ($id > 0 && Carbon::now()->addHours(336)->lt(Carbon::parse($date))) {
                $pavilion_locked_slots = $blocks->map(function ($block) use ($date, $pavilion_id) {
                    $start_time_final = Carbon::parse($date . ' ' . $block->start_time);
                    $end_time_final = Carbon::parse($date . ' ' . $block->end_time);
                    return [
                        'display' => '',
                        'id' => uniqid("schedule", true),
                        'resourceId' => $pavilion_id,
                        'reservation_id' => null,
                        'title' => "Horario Medico",
                        'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                        'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                        'editable' => false,
                        'surgery_info' => [],
                        'groupId' => 'locked',
                        'typeLock' => 'surgeon_schedule',
                        'textColor' => 'black', // optional
                        'backgroundColor' => '#ff8e8e', // optional
                        'overlap' => false,
                        'surgery_teams' => []
                    ];
                })->toArray();
            }

            $pavilion_reservations = PavilionReservation::with('patient', 'surgeon')->where('id', '!=', $id)->whereDate('start_date', $date)->whereIn('reservation_status', ['ACCEPTED']);

            if ($surgeon_id > 0) {
                $pavilion_reservations = $pavilion_reservations->where('surgeon_id', $surgeon_id);
            }

            if ($pavilion_id > 0) {
                $pavilion_reservations = $pavilion_reservations->where('pavilion_id', $pavilion_id);
            }

            $pavilion_reservations = $pavilion_reservations->get();

            foreach ($pavilion_reservations as $pavilion_reservation) {

                $item = [
                    'display' => '',
                    'id' => uniqid("schedule", true),
                    'resourceId' => $pavilion_id,
                    'reservation_id' => $pavilion_reservation->id,
                    'patient' => $pavilion_reservation->patient,
                    'surgeon' => $pavilion_reservation->surgeon,
                    'title' => $id == -1 ? '#' . $pavilion_reservation->id : 'No disponible',
                    'start' => Carbon::parse($pavilion_reservation->start_date)->format('Y-m-d\TH:i:s'),
                    'end' => Carbon::parse($pavilion_reservation->end_date)->format('Y-m-d\TH:i:s'),
                    'selectable' => true,
                    'editable' => false,
                    'resourceEditable' => true,
                    'surgery_info' => [],
                    'groupId' => 'locked',
                    'textColor' => 'black', // optional
                    'typeLock' => 'reservation',
                    'backgroundColor' => '#ff8e8e', // optional
                    'overlap' => true,
                    'surgery_teams' => []
                ];

                $pavilion_locked_slots[] = $item;
            }

            $pavilion_reservations = PavilionReservation::with('patient', 'surgeon')->where('id', $id)->whereDate('start_date', $date)->get();

            foreach ($pavilion_reservations as $pavilion_reservation) {
                $item = [
                    'display' => '',
                    'id' => uniqid("schedule", true),
                    'resourceId' => $pavilion_reservation->pavilion_id,
                    'reservation_id' => $pavilion_reservation->id,
                    'title' => 'Su reserva',
                    'patient' => $pavilion_reservation->patient,
                    'surgeon' => $pavilion_reservation->surgeon,
                    'start' => Carbon::parse($pavilion_reservation->start_date)->format('Y-m-d\TH:i:s'),
                    'end' => Carbon::parse($pavilion_reservation->end_date)->format('Y-m-d\TH:i:s'),
                    'selectable' => true,
                    'editable' => true,
                    'resourceEditable' => true,
                    'surgery_info' => [],
                    'groupId' => 'locked',
                    'type' => 'busy',
                    'typeLock' => 'reservation',
                    'textColor' => 'black', // optional
                    'backgroundColor' => '#00BBB7',
                    'overlap' => true,
                    'surgery_teams' => []
                ];

                $pavilion_locked_slots[] = $item;
            }
        }


        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ];
    }

    public static function getPavilionNotAvailableAllPavilion($id, $data, $surgeon_id = -1): array
    {
        $date = Carbon::parse($data)->format('Y-m-d');
        $day_of_week = Carbon::parse($date)->dayOfWeek;
        $pavilions = Pavilion::all();

        $holiday_calendar = HolidaysCalendar::whereDate('date', $date)->first();
        $pavilion_ranges = [];
        $pavilion_locked_slots = [];

        foreach ($pavilions as $pavilion) {
            $pavilion_id = $pavilion->id;

            $blocks = SurgeonBlock::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)->get();

            $pavilion_r = PavilionSchedule::where('pavilion_id', $pavilion_id)->where('day_of_week', $day_of_week)
                ->get();

            $pavilion_range = $pavilion_r->map(function ($pavilion_schedule) use ($date) {

                $start_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->start_time);
                $end_time_final = Carbon::parse($date . ' ' . $pavilion_schedule->end_time);

                return [
                    'id' => uniqid("schedule", true),
                    'resourceId' => $pavilion_schedule->pavilion_id,
                    'reservation_id' => null,
                    'title' => "",
                    'pavilion_id' => $pavilion_schedule->pavilion_id,
                    'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                    'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                    'surgery_info' => [],
                    'groupId' => 'available',
                    'selectable' => true,
                    'editable' => false,
                    'resourceEditable' => false,
                    'display' => 'inverse-background', // optional
                    'textColor' => 'black', // optional
                    'backgroundColor' => '#eff2f7', // optional
                    'surgery_teams' => []
                ];
            })->toArray();

            $pavilion_ranges = array_merge($pavilion_ranges, $pavilion_range);

            if ($holiday_calendar) {
                $pavilion_locked_slots[] =
                    [
                        'display' => '',
                        'id' => uniqid("schedule", true),
                        'resourceId' => $pavilion_id,
                        'reservation_id' => null,
                        'title' => "Feriado - {$holiday_calendar->name}",
                        'start' => $date . ' 00:00:00',
                        'end' => $date . ' 23:59:59',
                        'surgery_info' => [],
                        'groupId' => 'locked',
                        'editable' => false,
                        'resourceEditable' => false,
                        'typeLock' => 'holyday',
                        //                    'display' => 'background', // optional
                        'textColor' => 'black', // optional
                        'backgroundColor' => '#ffb38e', // optional
                        'surgery_teams' => []
                    ];
            } else {
                if ($id > 0 && Carbon::now()->addHours(336)->lt(Carbon::parse($date))) {
                    $pavilion_locked_slots[] = $blocks->map(function ($block) use ($date, $pavilion_id) {
                        $start_time_final = Carbon::parse($date . ' ' . $block->start_time);
                        $end_time_final = Carbon::parse($date . ' ' . $block->end_time);
                        return [
                            'display' => '',
                            'id' => uniqid("schedule", true),
                            'resourceId' => $pavilion_id,
                            'reservation_id' => null,
                            'title' => "Horario Medico",
                            'start' => $start_time_final->format('Y-m-d\TH:i:s'),
                            'end' => $end_time_final->format('Y-m-d\TH:i:s'),
                            'surgery_info' => [],
                            'editable' => false,
                            'resourceEditable' => false,
                            'groupId' => 'locked',
                            'typeLock' => 'surgeon_schedule',
                            'textColor' => 'black', // optional
                            'backgroundColor' => '#ff8e8e', // optional
                            'surgery_teams' => []
                        ];
                    })->toArray();
                }

                $pavilion_reservations_query = PavilionReservation::with('patient', 'surgeon')
                    ->where('id', '!=', $id)
                    ->whereDate('start_date', $date)
                    ->whereIn('reservation_status', ['CREATED', 'ACCEPTED', 'PATIENT_RECEIVED', 'SURGERY_PERFORMED'])
                    ->where('pavilion_id', $pavilion_id);

                if ($surgeon_id != -1) {
                    $pavilion_reservations_query->where('surgeon_id', $surgeon_id);
                }

                $pavilion_reservations = $pavilion_reservations_query->get();


                // Sigla Cirujano (pedida en el ítem anterior). (surgeon->acronym)
                // Sigla Cirugía.
                // Primer nombre + Apellido Paterno del paciente. (patient->first_name + patient->last_name)
                // Observación “Alergia al Látex” (SI / NO).
                // Tipo de anestesia (Staff o Externo).

                foreach ($pavilion_reservations as $pavilion_reservation) {
                    $item = [
                        'display' => '',
                        'id' => uniqid("schedule", true),
                        'resourceId' => $pavilion_id,
                        'reservation_id' => $pavilion_reservation->id,
                        'title' => '#' . $pavilion_reservation->id,
                        'patient' => $pavilion_reservation->patient,
                        'latex_allergy' => $pavilion_reservation->latex_allergy ? 'SI' : 'NO',
                        'anesthetist_staff' => $pavilion_reservation->require_anesthetist_staff ? 'Staff' : 'Externo',
                        'text_anesthetist_staff' => $pavilion_reservation->text_anesthetist_staff,
                        'surgeon' => $pavilion_reservation->surgeon,
                        'procedures' => collect($pavilion_reservation->procedures)->pluck('abbreviation')->implode(', '),
                        'start' => Carbon::parse($pavilion_reservation->start_date)->format('Y-m-d\TH:i:s'),
                        'end' => Carbon::parse($pavilion_reservation->end_date)->format('Y-m-d\TH:i:s'),
                        'surgery_info' => [],
                        'groupId' => 'available' . uniqid("schedule", true),
                        'textColor' => 'black',
                        'typeLock' => 'reservation',
                        'backgroundColor' => '#ff8e8e',
                        'surgery_teams' => []
                    ];

                    $pavilion_locked_slots[] = $item;
                }
            }
        }

        $pavilion_reservations_query = PavilionReservation::with('patient', 'surgeon')
            ->where('id', $id)
            ->whereDate('start_date', $date);

        if ($surgeon_id != -1) {
            $pavilion_reservations_query->where('surgeon_id', $surgeon_id);
        }

        $pavilion_reservations = $pavilion_reservations_query->get();

        foreach ($pavilion_reservations as $pavilion_reservation) {
            $item = [
                'display' => '',
                'id' => uniqid("schedule", true),
                'resourceId' => $pavilion_reservation->pavilion_id,
                'reservation_id' => $pavilion_reservation->id,
                'patient' => $pavilion_reservation->patient,
                'surgeon' => $pavilion_reservation->surgeon,
                'latex_allergy' => $pavilion_reservation->latex_allergy ? 'SI' : 'NO',
                'anesthetist_staff' => $pavilion_reservation->require_anesthetist_staff ? 'Externo' : 'Staff',
                'procedures' => collect($pavilion_reservation->procedures)->pluck('abbreviation')->implode(', '),
                'title' => 'Su reserva',
                'start' => Carbon::parse($pavilion_reservation->start_date)->format('Y-m-d\TH:i:s'),
                'end' => Carbon::parse($pavilion_reservation->end_date)->format('Y-m-d\TH:i:s'),
                'surgery_info' => [],
                'groupId' => 'available',
                'type' => 'busy',
                'overlap' => true,
                'typeLock' => 'reservation',
                'textColor' => 'black', // optional
                'backgroundColor' => '#00BBB7',
                'surgery_teams' => []
            ];

            $pavilion_locked_slots[] = $item;
        }

        return [
            'pavilion_ranges' => $pavilion_ranges,
            'pavilion_locked_slots' => $pavilion_locked_slots,
        ];
    }
}
