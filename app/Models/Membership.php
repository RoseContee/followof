<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Membership extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'product_id',
        //'name', 'description',
        'price', 'period', 'unit', 'follow_limit',
        'order', 'default',
    ];

    public function scopeDefault($query) {
        $query->where('default', 1);
    }


    public function users() {
        return $this->hasMany(User::class);
    }

    public function prices() {
        return $this->hasMany(Price::class);
    }
}
