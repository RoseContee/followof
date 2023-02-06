<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'customer_id', 'subscription_id', 'invoice_id', 'invoice_url', 'invoice_number',
        'membership_id', 'offer_id', 'amount', 'period', 'unit', 'started_at', 'end_at',
        'type',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}
