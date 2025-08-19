<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @method static Builder where($column, $value = null)
 * @method static Builder create(array $attributes = [])
 * @method public Builder update(array $values)
 */
class Procedure extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name',
        'abbreviation',
        'time_block',
        'price_base',
        'price_hospitalization_ambulatory',
        'price_hospitalization_night_shared',
        'price_hospitalization_night_individual',
        'price_supplies',
        'price_medicines',
        'price_right_to_pavilion',
        'price_anesthetist',
        'is_hospitalization_type',
        'is_active',
        'procedure_category_id',
        'is_visible',
    ];

    protected $casts = ['combined_surgery' => 'array'];


    public function procedure_category(): BelongsTo
    {
        return $this->belongsTo(ProcedureCategory::class);
    }

    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class);
    }

    public function surgeries(): BelongsToMany
    {
        return $this->belongsToMany(Surgery::class, 'surgery_procedure', 'procedure_id', 'surgery_id');
    }

    public function discount_surgeons(): BelongsToMany
    {
        return $this->belongsToMany(Surgeon::class,
            'discount_surgeon_procedure','procedure_id', 'surgeon_id');
    }


}
