<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Price extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'price_id', 'membership_id', 'offer_type', 'offer_id', 'price',
    ];

    public function scopeReferral($query) {
        $query->where('offer_type', 'referral');
    }


    public function membership() {
        return $this->belongsTo(Membership::class);
    }

    public function offer() {
        return $this->belongsTo(Referral::class, 'id', 'offer_id');
    }
}
