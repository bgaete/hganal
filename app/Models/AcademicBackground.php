<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AcademicBackground extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'institution',
        'start_date',
        'end_date',
        'attached',
        'surgeon_id',
    ];

    public function surgeon(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Surgeon::class);
    }
}
