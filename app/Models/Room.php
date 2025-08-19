<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @method static Builder where($column,$value = null)
 * @method static Builder create(array $attributes = [])
 * @method static Builder get()
 *
 * @method public Builder update(array $values)
 */
class Room extends Model
{
    use HasFactory;

    protected $fillable = [
        'type',
        'price',
        'price_extra_night',
        'code',
        'quantity',
        'is_active',
        'created_at',
        'updated_at'
    ];

    public function pavilion_reservations(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(PavilionReservation::class);
    }

}
