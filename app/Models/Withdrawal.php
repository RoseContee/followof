<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Withdrawal extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'amount',
        'country', 'currency',
        'holder_name', 'bank_name', 'routing_number', 'account_number', 'iban',
        'status', 'reason',
    ];

    public function scopeStatus($query, $status) {
        $query->where('status', $status);
    }

    public function scopePending($query) {
        $query->whereIn('status', ['pending', 'verified', 'in-progress']);
    }


    public function user() {
        return $this->belongsTo(User::class);
    }
}
