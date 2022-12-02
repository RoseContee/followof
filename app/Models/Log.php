<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Log extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'type', 'log', 'api_log_id',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function api_log() {
        return $this->belongsTo(APILog::class, 'id', 'api_log_id');
    }
}
