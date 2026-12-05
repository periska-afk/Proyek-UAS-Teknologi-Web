<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderDetail;
use App\Models\Laundry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderDetailController extends Controller
{
    public function index()
    {
        return response()->json(
            OrderDetail::with(['order', 'laundry'])->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|exists:orders,order_id',
            'laundry_id' => 'required|exists:laundries,laundry_id',
            'quantity' => 'required|numeric|min:0.01',
        ]);

        $detail = DB::transaction(function () use ($validated) {
            $laundry = Laundry::findOrFail(
                $validated['laundry_id']
            );

            $subtotal = $laundry->price * $validated['quantity'];

            $detail = OrderDetail::create([
                'order_id' => $validated['order_id'],
                'laundry_id' => $validated['laundry_id'],
                'quantity' => $validated['quantity'],
                'subtotal' => $subtotal,
            ]);

            $order = $detail->order;

            $order->update([
                'total_price' => $order->orderDetails()->sum('subtotal'),
            ]);

            return $detail;
        });

        return response()->json([
            'message' => 'Detail pesanan berhasil ditambahkan',
            'data' => $detail->load(['order', 'laundry'])
        ], 201);
    }

    public function show($id)
    {
        return response()->json(
            OrderDetail::with(['order', 'laundry'])->findOrFail($id)
        );
    }

    public function update(Request $request, $id)
    {
        $detail = OrderDetail::findOrFail($id);

        $validated = $request->validate([
            'order_id' => 'sometimes|required|exists:orders,order_id',
            'laundry_id' => 'sometimes|required|exists:laundries,laundry_id',
            'quantity' => 'sometimes|required|numeric|min:0.01',
        ]);

        DB::transaction(function () use ($detail, $validated) {
            $oldOrderId = $detail->order_id;

            $laundryId = $validated['laundry_id'] ?? $detail->laundry_id;
            $quantity = $validated['quantity'] ?? $detail->quantity;

            $laundry = Laundry::findOrFail($laundryId);
            $subtotal = $laundry->price * $quantity;

            $detail->update([
                ...$validated,
                'subtotal' => $subtotal,
            ]);

            $orderIds = array_unique([
                $oldOrderId,
                $detail->order_id,
            ]);

            foreach ($orderIds as $orderId) {
                $order = Order::findOrFail($orderId);

                $order->update([
                    'total_price' => $order->orderDetails()->sum('subtotal'),
                ]);
            }

            // Semua jenis layanan otomatis menjadi diproses
            // setelah jumlah atau berat disimpan oleh Admin.
            $order = Order::findOrFail($detail->order_id);

            if (
                $quantity > 0 &&
                $order->status === 'menunggu'
            ) {
                $order->update([
                    'status' => 'diproses'
                ]);
            }
        });

        return response()->json([
            'message' => 'Detail pesanan berhasil diperbarui',
            'data' => $detail->fresh()->load(['order', 'laundry'])
        ]);
    }

    public function destroy($id)
    {
        $detail = OrderDetail::findOrFail($id);
        $order = $detail->order;

        DB::transaction(function () use ($detail, $order) {
            $detail->delete();

            $order->update([
                'total_price' => $order->orderDetails()->sum('subtotal'),
            ]);
        });

        return response()->json([
            'message' => 'Detail pesanan berhasil dihapus'
        ]);
    }
}
