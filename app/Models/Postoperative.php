<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Postoperative extends Model
{
    use HasFactory;

    // protected $table = 'patient_rosters';

    protected $fillable = [
        'arsenalero',
        'nurse',
        'tens_pavilion',
        'tens_anesthetist',
        'pavilion_entry_date',
        'anesthesia_start_date',
        'surgery_start_date',
        'surgery_end_date',
        'duration_surgery',
        'is_biopsy',
        'recovery_entry_date',
        'recovery_departure_date',
        'transfer',
        'complications',
        'anesthesia_type',
        'surgery_type',
        'record_responsible',
        'days_hospitalized',
        'pavilion_reservation_id',
        'entry_at',
        'is_discharged',
        'discharged_at',
    ];

    public function pavilion_reservation(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(PavilionReservation::class);
    }

    public function adverse_events(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(PostoperativeAdverseEvent::class);
    }
}
