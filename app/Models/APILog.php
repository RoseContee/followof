<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class APILog extends Model
{
    use HasFactory;

    protected $table = 'api_logs';

    protected $fillable = [
        'user_id', 'site', 'url', 'method', 'body', 'status', 'response'
    ];

    public function scopeFollowof($query) {
        $query->where('site', 'followof');
    }

    public function scopeOnlyfans($query) {
        $query->where('site', 'onlyfans');
    }


    public function user() {
        return $this->belongsTo(User::class);
    }

    public function log() {
        return $this->hasOne(APILog::class, 'api_log_id', 'id');
    }
}
