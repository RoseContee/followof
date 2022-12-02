<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Faq extends Model
{
    use HasFactory;

    protected $fillable = [
        'type', 'question', 'answer', 'order',
    ];

    public function scopeType($query, $type) {
        $query->where('type', $type);
    }
}
