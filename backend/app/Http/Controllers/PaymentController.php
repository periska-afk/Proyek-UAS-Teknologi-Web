<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index()
    {
        return response()->json(
            Payment::with('order')->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|exists:orders,order_id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|in:tunai,transfer,qris',
        ]);

        $payment = Payment::where('order_id', $validated['order_id'])
            ->first();

        $data = [
            'amount' => $validated['amount'],
            'payment_method' => $validated['payment_method'],
            'payment_status' => 'lunas',
            'payment_date' => now()->toDateString(),
        ];

        if ($payment) {
            $payment->update($data);

            return response()->json([
                'message' => 'Pembayaran berhasil diperbarui',
                'data' => $payment
            ]);
        }

        $data['order_id'] = $validated['order_id'];

        $payment = Payment::create($data);

        return response()->json([
            'message' => 'Pembayaran berhasil dikirim',
            'data' => $payment
        ], 201);
    }

    public function show($id)
    {
        return response()->json(
            Payment::with('order')->findOrFail($id)
        );
    }

    public function update(Request $request, $id)
    {
        return response()->json([
            'message' => 'Status pembayaran ditentukan otomatis.'
        ], 403);
    }

    public function destroy($id)
    {
        $payment = Payment::findOrFail($id);
        $payment->delete();

        return response()->json([
            'message' => 'Pembayaran berhasil dihapus'
        ]);
    }
}
