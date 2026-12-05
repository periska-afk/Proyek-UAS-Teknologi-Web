<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Laundry;

class LaundrySeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'name' => 'Cuci Setrika - Reguler',
                'service_type' => 'cuci_setrika',
                'service_speed' => 'reguler',
                'description' => 'Layanan cuci dan setrika reguler',
                'price' => 5000,
                'duration' => 3,
            ],
            [
                'name' => 'Cuci Setrika - Express',
                'service_type' => 'cuci_setrika',
                'service_speed' => 'express',
                'description' => 'Layanan cuci dan setrika express',
                'price' => 7000,
                'duration' => 1,
            ],
            [
                'name' => 'Cuci Setrika - Same Day',
                'service_type' => 'cuci_setrika',
                'service_speed' => 'same_day',
                'description' => 'Layanan cuci dan setrika selesai hari yang sama',
                'price' => 9000,
                'duration' => 0,
            ],
            [
                'name' => 'Cuci Kering - Reguler',
                'service_type' => 'cuci_kering',
                'service_speed' => 'reguler',
                'description' => 'Layanan cuci kering reguler',
                'price' => 4000,
                'duration' => 3,
            ],
            [
                'name' => 'Cuci Kering - Express',
                'service_type' => 'cuci_kering',
                'service_speed' => 'express',
                'description' => 'Layanan cuci kering express',
                'price' => 5000,
                'duration' => 1,
            ],
            [
                'name' => 'Cuci Kering - Same Day',
                'service_type' => 'cuci_kering',
                'service_speed' => 'same_day',
                'description' => 'Layanan cuci kering selesai hari yang sama',
                'price' => 7000,
                'duration' => 0,
            ],
            [
                'name' => 'Setrika Saja - Reguler',
                'service_type' => 'setrika_saja',
                'service_speed' => 'reguler',
                'description' => 'Layanan setrika saja reguler',
                'price' => 4000,
                'duration' => 3,
            ],
            [
                'name' => 'Setrika Saja - Express',
                'service_type' => 'setrika_saja',
                'service_speed' => 'express',
                'description' => 'Layanan setrika saja express',
                'price' => 5000,
                'duration' => 1,
            ],
            [
                'name' => 'Setrika Saja - Same Day',
                'service_type' => 'setrika_saja',
                'service_speed' => 'same_day',
                'description' => 'Layanan setrika saja selesai hari yang sama',
                'price' => 7000,
                'duration' => 0,
            ],
        ];

        foreach ($services as $service) {
            Laundry::updateOrCreate(
                [
                    'service_type' => $service['service_type'],
                    'service_speed' => $service['service_speed'],
                ],
                $service
            );
        }
    }
}
