<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PasswordReset extends Model
{
    use HasFactory;

    public $timestamps = false;

    protected $fillable = [
        'type', 'email', 'token', 'created_at',
    ];

    public function scopeAdmin($query) {
        $query->where('type', 'admin');
    }

    public function scopeUser($query) {
        $query->where('type', 'user');
    }
}
