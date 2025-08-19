<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SurgeonTeam extends Model
{
    use HasFactory;

    protected $fillable = [
        'id_number',
        'id_number_type',
        'first_name',
        'last_name',
        'second_last_name',
        'address',
        'phone_code',
        'phone',
        'role',
        'is_principal',
        'surgeon_id',
    ];

    protected $appends = [
        'full_name'
    ];

    public function getFullNameAttribute(): string
    {
        return ucfirst($this->first_name) . ' ' . ucfirst($this->last_name) . ($this->second_last_name ? ' ' . ucfirst($this->second_last_name) : '');
    }

    public function surgeon(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Surgeon::class);
    }
}
