<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Patient
 *
 * @mixin Eloquent
 */

/**
 * @method static Builder where($column,$value = null)
 * @method static Builder create(array $attributes = [])
 * @method public Builder update(array $values)
 */
class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'id_number',
        'id_number_type',
        'first_name',
        'last_name',
        'second_last_name',
        'email',
        'address',
        'phone_code',
        'phone',
        'contact_name',
        'contact_phone_code',
        'contact_phone',
        'birthdate',
        'allergies',
        'emergency_email',
    ];

    protected $appends = [
        'full_name',
        'age'
    ];

    public function setBirthdateAttribute($value): void
    {
        $this->attributes['birthdate'] = empty($value) ? null : Carbon::parse($value)->format('Y-m-d');
    }


    public function getFullNameAttribute(): string
    {
        $firstName = trim($this->first_name ?? '');
        $lastName = trim($this->last_name ?? '');
        $secondLastName = trim($this->second_last_name ?? '');
    
        $firstNameParts = preg_split('/\s+/', $firstName);
    
        if (count($firstNameParts) === 1) {
            return collect([$firstName, $lastName, $secondLastName])
                ->filter()
                ->map(fn($part) => ucfirst($part))
                ->implode(' ');
        }
    
        $full = ucfirst($firstName);
        $apellidoCompleto = trim("$lastName $secondLastName");
    
        if (!str_contains(strtolower($full), strtolower($lastName))) {
            $full .= ' ' . collect([$lastName, $secondLastName])
                ->filter()
                ->map(fn($part) => ucfirst($part))
                ->implode(' ');
        }
    
        return trim($full);
    }

    public function getAgeAttribute(): string
    {
        return Carbon::parse($this->attributes['birthdate'])->diff(now())->format('%y');
    }


    public function pavilion_reservations(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(PavilionReservation::class);
    }

}
