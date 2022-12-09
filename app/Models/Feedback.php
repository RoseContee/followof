<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Feedback extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'feedbacks';

    protected $fillable = [
        'user_id', 'email', 'content', 'attach', 'read', 'replied'
    ];

    public function scopeRead($query) {
        $query->where('read', 1);
    }

    public function scopeNotRead($query) {
        $query->where('read', 0);
    }

    public function scopeReplied($query) {
        $query->where('replied', 1);
    }

    public function scopeNotReplied($query) {
        $query->where('replied', 0);
    }


    public function user() {
        return $this->belongsTo(User::class);
    }
}
