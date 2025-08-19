<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PatientReception extends Model
{
    use HasFactory;

    protected $fillable = [
        'is_pcr_positive',
        'token_pre_inscription',
        'has_mobility_pass_enabled',
        'inlet_temperature',
        'pavilion_reservation_id',
        'pre_inscription_date_at',
        'date_admission'
    ];

    public function patient_reception_exams(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(PatientReceptionExam::class);
    }

    public function pavilion_reservation(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(PavilionReservation::class);
    }
}
