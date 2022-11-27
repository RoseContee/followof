<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bank extends Model
{
    use HasFactory;

    protected $primaryKey = 'user_id';

    protected $fillable = [
        'user_id', 'country', 'currency',
        'holder_name', 'bank_name', 'routing_number', 'account_number', 'iban',
    ];

    public function user() {
        $this->belongsTo(User::class);
    }
}
