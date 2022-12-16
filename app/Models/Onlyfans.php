<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Onlyfans extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'onlyfans_id', 'name', 'username', 'avatar', 'subscribePrice',
        'performerTop', 'lifetime_balance', 'pending_balance', 'payout_stats',
        'all', 'active', 'expired', 'following', 'scanned_at',
        'total_followed', 'followed_active', 'followed_expired', 'followed_at',
        'cookie'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function subs() {
        return $this->hasMany(Sub::class, 'onlyfans_id', 'onlyfans_id');
    }
}
