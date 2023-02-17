<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Referral extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'type', 'user_id', 'name', 'code', 'description',
        'discount', 'discount_type', 'clicks', 'signups', 'upgrades',
        'default',
    ];

    public function scopeOffer($query) {
        $query->where('type', 'offer');
    }

    public function scopeCode($query, $code) {
        $query->where('code', $code);
    }

    public function scopeDefault($query) {
        $query->where('type', 'offer')
            ->where('default', 1);
    }


    public function user() {
        return $this->belongsTo(User::class);
    }

    public function prices() {
        return $this->hasMany(Price::class, 'offer_id', 'id');
    }


    public static function generateCode($seed) {
        do {
            $code = str_shuffle(Str::random(6).$seed);
        } while (self::where('code', $code)->exists());
        return $code;
    }
}
