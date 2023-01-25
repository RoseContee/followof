<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sub extends Model
{
    use HasFactory;

    protected $fillable = [
        'onlyfans_id',
        'sub_id', 'name', 'username', 'displayName', 'avatar', 'active',
        'rebill', 'subscribe_at', 'expired_at', 'duration',
        'totalSumm', 'subscribesSumm', 'postsSumm', 'messagesSumm', 'streamsSumm', 'tipsSumm',
        'last_seen', 'status', 'allowed', 'error',
    ];

    public function scopeActive($query) {
        $query->where('active', true);
    }

    public function scopeExpired($query) {
        $query->where('active', false);
    }

    public function scopeFollowing($query) {
        $query->where('status', 'followed');
    }

    public function scopePremium($query) {
        $query->where('status', 'skipped');
    }

    public function scopePending($query) {
        $query->where('status', 'pending');
    }

    public function scopeAllowed($query) {
        $query->where('allowed', true);
    }

    public function scopeNotAllowed($query) {
        $query->where('allowed', false);
    }

    public function scopeSearch($query, $keyword) {
        $query->where(function($query) use ($keyword) {
            $query->where('sub_id', $keyword)
                ->orWhere('name', 'like', "%{$keyword}%")
                ->orWhere('username', 'like', "%{$keyword}%");
        });
    }


    public function onlyfans() {
        return $this->belongsTo(Onlyfans::class, 'onlyfans_id', 'onlyfans_id');
    }
}
