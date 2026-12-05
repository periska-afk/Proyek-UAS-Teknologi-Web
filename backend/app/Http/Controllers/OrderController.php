<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Laundry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index()
    {
        return response()->json(
            Order::with(['orderDetails.laundry', 'payment'])->latest()->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:150',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'delivery_method' => 'required|in:antar-jemput,datang-langsung',
            'pickup_date' => 'nullable|date',
            'laundry_id' => 'required|exists:laundries,laundry_id',
        ]);

        $laundry = Laundry::findOrFail($validated['laundry_id']);

        $isKiloan = !in_array($laundry->service_type, [
            'cuci_satuan',
            'barang_khusus'
        ]);

        if (!$isKiloan) {
            $quantityValidated = $request->validate([
                'quantity' => 'required|integer|min:1',
            ]);

            $quantity = $quantityValidated['quantity'];
            $subtotal = $laundry->price * $quantity;
        } else {
            // Berat akan diisi admin setelah pakaian ditimbang.
            $quantity = 0;
            $subtotal = 0;
        }

        $order = DB::transaction(function () use (
            $validated,
            $laundry,
            $quantity,
            $subtotal
        ) {
            $order = Order::create([
                'customer_name' => $validated['customer_name'],
                'phone' => $validated['phone'],
                'address' => $validated['address'],
                'delivery_method' => $validated['delivery_method'],
                'order_date' => now()->toDateString(),
                'pickup_date' => $validated['delivery_method'] === 'antar-jemput'
                    ? ($validated['pickup_date'] ?? null)
                    : null,
                'completed_date' => null,
                'total_price' => $subtotal,
                'status' => 'menunggu',
            ]);

            $order->orderDetails()->create([
                'laundry_id' => $laundry->laundry_id,
                'quantity' => $quantity,
                'subtotal' => $subtotal,
            ]);

            return $order;
        });

        return response()->json([
            'message' => 'Pesanan berhasil ditambahkan',
            'data' => $order->load(['orderDetails.laundry', 'payment'])
        ], 201);
    }

    public function show($id)
    {
        return response()->json(
            Order::with(['orderDetails.laundry', 'payment'])
                ->findOrFail($id)
        );
    }

    public function update(Request $request, $id)
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'customer_name' => 'sometimes|required|string|max:150',
            'phone' => 'sometimes|required|string|max:20',
            'address' => 'sometimes|required|string',
            'delivery_method' => 'sometimes|required|in:antar-jemput,datang-langsung',
            'order_date' => 'sometimes|required|date',
            'pickup_date' => 'nullable|date',
            'completed_date' => 'nullable|date',
            'total_price' => 'sometimes|required|numeric|min:0',
            'status' => 'sometimes|in:menunggu,diproses,selesai,diambil',
        ]);

        $order->update($validated);

        return response()->json([
            'message' => 'Pesanan berhasil diperbarui',
            'data' => $order
        ]);
    }

    public function destroy($id)
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json([
            'message' => 'Pesanan berhasil dihapus'
        ]);
    }
}
