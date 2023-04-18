<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'email', 'password', 'customer_id',
        'membership_id', 'membership_expired_at', 'subscription_id', 'subscription_price', 'subscription_active',
        'last_payment_intent',
        'referral_id', 'signup_refer', 'upgraded', 'trial_start', 'active',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password', 'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function getJWTIdentifier() {
        return $this->getKey();
    }

    public function getJWTCustomClaims() {
        return [];
    }


    public function scopeActive($query) {
        $query->where('active', 1);
    }

    public function scopeFree($query) {
        $query->whereNull('membership_id');
    }

    public function scopeNotFree($query) {
        $query->whereNotNull('membership_id');
    }


    public function profile() {
        return $this->hasOne(Profile::class);
    }

    public function membership() {
        return $this->belongsTo(Membership::class);
    }

    public function refer() {
        return $this->belongsTo(Referral::class, 'referral_id');
    }

    public function signupRefer() {
        return $this->belongsTo(User::class, 'signup_refer', 'id')->withTrashed();
    }

    public function referrals() {
        return $this->hasMany(Referral::class);
    }

    public function saved_card() {
        return $this->hasOne(SavedCard::class);
    }

    public function bank() {
        return $this->hasOne(Bank::class);
    }

    public function withdrawals() {
        return $this->hasMany(Withdrawal::class);
    }

    public function feedbacks() {
        return $this->hasMany(Feedback::class);
    }

    public function transactions() {
        return $this->hasMany(Transaction::class);
    }

    public function onlyfans() {
        return $this->hasMany(Onlyfans::class);
    }

    public function subs() {
        return $this->belongsToMany(Sub::class, 'onlyfans', 'user_id', 'onlyfans_id', 'id', 'onlyfans_id')
            ->as('onlyfans')
            ->withTimestamps();
    }

    public function logs() {
        return $this->hasMany(Log::class);
    }

    public function api_logs() {
        return $this->hasMany(APILog::class);
    }
}
