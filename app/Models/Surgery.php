<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Surgery extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'iso',
        'name',
        'is_active'
    ];

    public function procedures(): \Illuminate\Database\Eloquent\Relations\BelongsToMany
    {
        return $this->belongsToMany(Procedure::class,'surgery_procedure','surgery_id','procedure_id');
    }
}
