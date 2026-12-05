<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id('order_id');
            $table->string('customer_name', 150);
            $table->string('phone', 20);
            $table->text('address');
            $table->date('order_date');
            $table->date('pickup_date')->nullable();
            $table->date('completed_date')->nullable();
            $table->decimal('total_price', 12, 2);
            $table->enum('status', [
                'menunggu',
                'diproses',
                'selesai',
                'diambil'
            ])->default('menunggu');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};