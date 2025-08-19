<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'group',
        'key',
        'is_editable',
        'value',
    ];

    public function setKeyAttribute($value)
    {
        $this->attributes['key'] = mb_strtoupper(Str::slug($value, '_'));
    }

    public function setGroupAttribute($value)
    {
        $this->attributes['group'] = mb_strtoupper(Str::slug($value, '_'));
    }

    public static function getValue(string $key)
    {

        if(env('APP_ENV') != 'production'){
            Cache::flush();
        }

        $normalizedValue = strtolower(Str::slug($key, '_'));

        try {
            if (!Cache::has($normalizedValue)) {
                $item = Setting::where('key', $normalizedValue)->first();
                Cache::put($normalizedValue, $item->value);
            }
            return Cache::get($normalizedValue);
        } catch (\Exception $exception) {
            return null;
        }
    }
}
