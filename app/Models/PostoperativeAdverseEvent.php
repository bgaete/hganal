<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PostoperativeAdverseEvent extends Model
{
    use HasFactory;

    protected $fillable = [
        'date',
        'service',
        'option',
        'shift',
        'category',
        'facts_ocurred',
        'taken_actions',
        'improvements_suggestion',
        'professional_name',
        'professional_position',
        'professional_service',
        'professional_email',
        'is_reported',
        'responsible_reported',
        'postoperative_id',
    ];
}
