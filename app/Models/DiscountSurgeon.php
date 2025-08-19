<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class DiscountSurgeon extends Model
{
    use HasFactory;

    protected $fillable = [
        'id',
        'surgeon_id',
        'discount',
        ];

    public function surgeon(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Surgeon::class);
    }

    public function discount_procedures(): BelongsToMany
    {
        return $this->belongsToMany(Procedure::class,
            'discount_surgeon_procedure','discount_surgeon_id', 'procedure_id');
    }

}
