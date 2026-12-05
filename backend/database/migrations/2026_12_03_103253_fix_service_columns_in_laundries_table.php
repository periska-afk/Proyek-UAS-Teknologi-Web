
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('laundries', function (Blueprint $table) {
            if (!Schema::hasColumn('laundries', 'service_type')) {
                $table->string('service_type')->nullable();
            }

            if (!Schema::hasColumn('laundries', 'service_speed')) {
                $table->string('service_speed')->nullable();
            }
        });
    }

    public function down(): void
    {
        // Tidak menghapus kolom agar data layanan tetap aman.
    }
};
