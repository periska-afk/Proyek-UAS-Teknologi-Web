<?php

namespace App\Http\Controllers;

use App\Models\Laundry;
use Illuminate\Http\Request;

class LaundryController extends Controller
{
    public function index()
    {
        return response()->json(Laundry::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'service_type' => 'required|in:cuci_kering,cuci_setrika,setrika_saja,cuci_satuan,barang_khusus',
            'service_speed' => 'nullable|required_unless:service_type,barang_khusus|in:reguler,express,same_day',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'img' => 'nullable|string',
            'duration' => 'required|integer|min:0',
        ]);

        $laundry = Laundry::create($validated);

        return response()->json([
            'message' => 'Layanan laundry berhasil ditambahkan',
            'data' => $laundry
        ], 201);
    }

    public function show($id)
    {
        return response()->json(Laundry::findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $laundry = Laundry::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:150',
            'service_type' => 'sometimes|required|in:cuci_kering,cuci_setrika,setrika_saja,cuci_satuan,barang_khusus',
            'service_speed' => 'sometimes|nullable|required_unless:service_type,barang_khusus|in:reguler,express,same_day',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric|min:0',
            'img' => 'nullable|string',
            'duration' => 'sometimes|required|integer|min:0',
        ]);

        $laundry->update($validated);

        return response()->json([
            'message' => 'Layanan laundry berhasil diperbarui',
            'data' => $laundry
        ]);
    }

    public function destroy($id)
    {
        $laundry = Laundry::findOrFail($id);

        // Cegah penghapusan layanan yang sudah digunakan pesanan.
        $hasOrders = \App\Models\OrderDetail::where(
            'laundry_id',
            $laundry->laundry_id
        )->exists();

        if ($hasOrders) {
            return response()->json([
                'message' => 'Layanan tidak dapat dihapus karena sudah digunakan dalam pesanan.'
            ], 409);
        }

        $laundry->delete();

        return response()->json([
            'message' => 'Layanan laundry berhasil dihapus'
        ]);
    }
}
