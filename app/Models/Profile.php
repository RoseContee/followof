<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    use HasFactory;

    protected $primaryKey = 'user_id';

    protected $fillable = [
        'user_id', 'country', 'referral_balance', 'name',
        'follow_tool', 'follow_active_subs', 'follow_expired_subs',
        'follow_priority', 'follow_order', 'daily_max_follow', 'scan_tool', 'scan_interval',
        'time_waster_helper',
        'onlyfans_id', 'username',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function onlyfans() {
        return $this->belongsTo(Onlyfans::class, 'onlyfans_id', 'onlyfans_id');
    }
}
