<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Clinic extends Model
{
    use HasFactory;
    
    protected $fillable = ['name', 'address', 'phone', 'abreviation', 'email', 'color'];

    public function pavilions()
    {
        return $this->hasMany(Pavilion::class);
    }

    public function surgeons()
    {
        return $this->belongsToMany(Surgeon::class)
                    ->withPivot('is_preferred')
                    ->withTimestamps();
    }

}
