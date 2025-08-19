<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PavilionBudget extends Model
{
    use HasFactory;

    protected $fillable = [
        'request_date',
        'start_date',
        'end_date',
        'real_start_date',
        'real_end_date',
        'time_surgeon',
        'is_hospitalized',
        'hospitalized_days',
        'clinical_samples_quantity',
        'room_type',
        'require_anesthetist_staff',
        'price',
        'procedures',
        'surgeon_data',
        'surgeon_team',
        'additional_surgeon_team',
        'price_request',
        'patient_id',
        'surgeon_id',
        'supplies',
    ];

    protected $casts = [
        'procedures' => 'array',
        'supplies' => 'array',
        'price'=>'array',
        'surgeon_team' => 'array',
        'additional_surgeon_team' => 'array',
        'surgeon_data' => 'array',
    ];



    public function patient(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    public function surgeon(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Surgeon::class);
    }

    public function excel_patient()
    {
        return $this->belongsTo(Patient::class, 'patient_id', 'id');
    }

    public function excel_surgeon()
    {
        return $this->belongsTo(Surgeon::class, 'surgeon_id', 'id');
    }
}
