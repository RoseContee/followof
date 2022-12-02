<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SavedCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'customer_id', 'brand', 'brand_icon', 'last4', 'default',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}
