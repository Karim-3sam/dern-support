<?php



namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\RepairRequest;

class CustomerDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $requests = RepairRequest::where('user_id', $user->id)->get();

        return response()->json([
            'user' => $user,
            'requests' => $requests
        ]);
    }

    public function updateRequest(Request $request, $id)
    {
        $repair = RepairRequest::where('id', $id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        // لو الطلب مكتمل خلاص، مينفعش يعدله
        if ($repair->status === 'completed') {
            return response()->json(['message' => 'Request already completed. Cannot edit.'], 403);
        }

        $request->validate([
            'device_type' => 'required|string',
            'issue_description' => 'required|string',
            'service_type' => 'required|string|in:on-site,delivery'
        ]);

        $repair->update($request->only(['device_type', 'issue_description', 'service_type']));

        return response()->json(['message' => 'Request updated', 'data' => $repair]);
    }
}
