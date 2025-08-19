<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class PatientReceptionExam extends Model
{
    use HasFactory;

    protected $fillable = [
        'file',
        'name',
        'patient_reception_id'
    ];

    protected $appends = ['url'];

    public function patient_reception(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(PatientReception::class);
    }

    public function getUrlAttribute()
    {
        if (strpos($this->attributes['file'], 'http') !== false) {
            return $this->attributes['file'];
        }
        return env('APP_URL') . Storage::url($this->attributes['file']);
    }
}
