<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ClinicSurgeon extends Model
{
    // Nombre de la tabla
    protected $table = 'clinic_surgeon';

    // Columnas que se pueden asignar masivamente
    protected $fillable = [
        'clinic_id',
        'surgeon_id',
        'is_preferred',
    ];

    /**
     * Relación con la tabla de clínicas.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function clinic(): BelongsTo
    {
        return $this->belongsTo(Clinic::class, 'clinic_id');
    }

    /**
     * Relación con la tabla de cirujanos.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo
     */
    public function surgeon(): BelongsTo
    {
        return $this->belongsTo(Surgeon::class, 'surgeon_id');
    }

    /**
     * Accesor para obtener si la clínica es preferida como atributo booleano.
     *
     * @return bool
     */
    public function getIsPreferredAttribute(): bool
    {
        return (bool) $this->attributes['is_preferred'];
    }

    /**
     * Establecer el valor de is_preferred.
     *
     * @param mixed $value
     * @return void
     */
    public function setIsPreferredAttribute($value)
    {
        $this->attributes['is_preferred'] = filter_var($value, FILTER_VALIDATE_BOOLEAN);
    }
}
