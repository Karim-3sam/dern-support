<?php

namespace App\Http\Controllers;

use App\Models\RepairRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RepairRequestController extends Controller
{
    // 📄 عرض الطلبات
    public function index()
    {
        // لو أدمن يشوف كل الطلبات
        if (Auth::user()->role === 'admin') {
            return RepairRequest::with('user')->get();
        }

        // المستخدم العادي يشوف طلباته فقط
        return RepairRequest::where('user_id', Auth::id())->get();
    }

    // ➕ إنشاء طلب جديد (مستخدم فقط)
    public function store(Request $request)
    {
        $request->validate([
            'device_type' => 'required|string',
            'issue_description' => 'required|string',
            'service_type' => 'required|string|in:on-site,delivery',
        ]);

        $repair = RepairRequest::create([
            'user_id' => Auth::id(),
            'device_type' => $request->device_type,
            'issue_description' => $request->issue_description,
            'service_type' => $request->service_type,
            'status' => 'pending', // الحالة الابتدائية
        ]);

        return response()->json(['message' => 'Repair request created', 'data' => $repair], 201);
    }

    // 🔍 عرض طلب معين (للمستخدم أو الأدمن)
    public function show($id)
    {
        $repair = RepairRequest::findOrFail($id);

        if (Auth::user()->role !== 'admin' && $repair->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return $repair;
    }

    // ✏️ تحديث طلب
    public function update(Request $request, $id)
    {
        $repair = RepairRequest::findOrFail($id);

        if (Auth::user()->role === 'admin') {
            // الأدمن يحدث الحالة فقط
            $request->validate(['status' => 'required|in:pending,in_progress,completed']);
            $repair->update(['status' => $request->status]);
        } else {
            // المستخدم يحدث تفاصيل الطلب فقط
            if ($repair->user_id !== Auth::id()) {
                return response()->json(['message' => 'Unauthorized'], 403);
            }

            $request->validate([
                'device_type' => 'required|string',
                'issue_description' => 'required|string',
                'service_type' => 'required|string|in:on-site,delivery',
            ]);

            $repair->update($request->only(['device_type', 'issue_description', 'service_type']));
        }

        return response()->json(['message' => 'Repair request updated', 'data' => $repair]);
    }
}
