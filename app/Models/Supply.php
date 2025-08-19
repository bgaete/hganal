<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Supply extends Model
{
    use HasFactory;

    protected $fillable = [
        'id',
        'code',
        'description',
        'stock',
        'price',
        'is_active',
        'created_at',
        'updated_at'
    ];

    protected $appends = ['quantity'];

    public function getQuantityAttribute()
    {
        return 0;
    }

}
