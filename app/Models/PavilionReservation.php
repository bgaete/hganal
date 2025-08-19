<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class PavilionReservation extends Model
{
    const REQUEST_STATUS = [
        'CREATED' => 'CREATED',
        'ACCEPTED' => 'ACCEPTED',
        'REJECTED' => 'REJECTED',
        'CANCELLED' => 'CANCELLED',
        'PAID' => 'PAID',
    ];

    use HasFactory;

    protected $fillable = [
        'request_date',
        'start_date',
        'end_date',
        'start_date_request',
        'end_date_request',
        'is_block',
        'is_hospitalized',
        'hospitalized_days',
        'room_type',
        'room_name',
        'end_date_hospitalized',
        'time_surgeon',
        'require_anesthetist_staff',
        'text_anesthetist_staff',
        'latex_allergy',
        'surgical_instruments',
        'special_clinical_supplies_equipment',
        'other_observations',
        'other_allergies',
        'price',
        'procedures',
        'procedures_request',
        'surgeon_data',
        'surgeon_team',
        'supplies',
        'additional_surgeon_team',
        'clinical_samples_quantity',
        'reservation_status',
        'reservation_status_message',
        'pavilion_id',
        'patient_id',
        'surgeon_id',
        'total',
    ];

    protected $casts = [
        'procedures' => 'array',
        'procedures_request' => 'array',
        'price' => 'array',
        'price_request' => 'array',
        'surgeon_team' => 'array',
        'supplies' => 'array',
        'additional_surgeon_team' => 'array',
        'surgeon_data' => 'array'
    ];

    public function pavilion(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Pavilion::class)->with('clinic');
    }

    public function patient(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    public function surgeon(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Surgeon::class);
    }

    public function patient_reception(): HasOne
    {
        return $this->hasOne(PatientReception::class);
    }

}
