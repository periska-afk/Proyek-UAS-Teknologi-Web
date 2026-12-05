<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Laundry extends Model
{
    protected $table = 'laundries';

    protected $primaryKey = 'laundry_id';

    protected $fillable = [
        'name',
        'service_type',
        'service_speed',
        'description',
        'price',
        'img',
        'duration',
    ];

    public function orderDetails()
    {
        return $this->hasMany(OrderDetail::class, 'laundry_id', 'laundry_id');
    }
}
