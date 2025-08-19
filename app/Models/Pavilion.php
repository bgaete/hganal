<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @method static Builder where($column,$value = null)
 * @method static Builder create(array $attributes = [])
 * @method public Builder update(array $values)
 */
class Pavilion extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name',
        'description',
        'is_active',
        'clinic_id'
    ];

    public function pavilion_reservations(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(PavilionReservation::class);
    }

    public function clinic(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Clinic::class);
    }

    
}
