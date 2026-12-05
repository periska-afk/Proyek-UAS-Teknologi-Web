<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderDetail extends Model
{
    protected $table = 'order_details';

    protected $primaryKey = 'detail_id';

    protected $fillable = [
        'order_id',
        'laundry_id',
        'quantity',
        'subtotal',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class, 'order_id', 'order_id');
    }

    public function laundry()
    {
        return $this->belongsTo(Laundry::class, 'laundry_id', 'laundry_id');
    }
}