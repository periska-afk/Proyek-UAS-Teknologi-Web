<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id('payment_id');

            $table->foreignId('order_id')
                ->constrained('orders', 'order_id')
                ->onDelete('cascade');

            $table->decimal('amount', 12, 2);

            $table->enum('payment_method', [
                'tunai',
                'transfer',
                'qris'
            ]);

            $table->enum('payment_status', [
                'belum_bayar',
                'menunggu_verifikasi',
                'lunas'
            ])->default('belum_bayar');

            $table->date('payment_date')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};