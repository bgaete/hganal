<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Passport\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class Assistant extends Authenticatable
{
    use HasApiTokens, HasRoles, HasFactory, Notifiable;

    protected $fillable = [
        'id_number',
        'id_number_type',
        'first_name',
        'last_name',
        'second_last_name',
        'email',
        'password',
        'recovery_token',
        'phone_code',
        'phone',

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
        'select_permissions'
    ];

    public function getSelectPermissionsAttribute()
    {
        return $this->permissions->map(function ($permission) {
            return [
                'label' => $permission->public_name,
                'value' => $permission->id
            ];
        });
    }

    public function getFullNameAttribute(): string
    {
        return ucfirst($this->first_name) . ' ' . ucfirst($this->last_name) . ($this->second_last_name ? ' ' . ucfirst($this->second_last_name) : '');
    }

    public function surgeons(): \Illuminate\Database\Eloquent\Relations\BelongsToMany
    {
        return $this->belongsToMany(Surgeon::class,
         'assistant_surgeon', 'assistant_id', 'surgeon_id');
    }


}
