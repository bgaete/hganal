<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;
use Laravel\Passport\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class Surgeon extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, HasRoles;

    protected $fillable = [
        'id_number',
        'id_number_type',
        'first_name',
        'last_name',
        'acronym', // new field
        'birthdate',
        'second_last_name',
        'address',
        'phone_code',
        'phone',
        'medical_consultation_address',
        'medical_consultation_phone_code',
        'medical_consultation_phone',
        'email',
        'recovery_token',
        'password',
        'photo'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    protected $appends = [
        'full_name',
        'photo_url'
    ];

    public function getPhotoUrlAttribute(): string
    {
        return $this->photo ? env('APP_URL') . Storage::url($this->photo) : '';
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

    public function assistants(): BelongsToMany
    {
        return $this->belongsToMany(Assistant::class,
            'assistant_surgeon','surgeon_id', 'assistant_id');
    }

    public function surgeon_blocks(): HasMany
    {
        return $this->hasMany(SurgeonBlock::class);
    }

    public function academic_background(): HasMany
    {
        return $this->hasMany(AcademicBackground::class);
    }

    public function discount_surgeon(): HasMany
    {
        return $this->hasMany(DiscountSurgeon::class);
    }

    public function clinics()
    {
        return $this->belongsToMany(Clinic::class)
                    ->withPivot('is_preferred') // Incluye el campo adicional
                    ->withTimestamps();
    }




}
