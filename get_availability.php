<?php
/**
 * TurfSpot Availability Checker API (Ajax Endpoint)
 * Returns status (available, booked, permanent) for all daily hourly slots.
 */

header('Content-Type: application/json');
require_once 'db_connect.php';

$booking_date = isset($_GET['booking_date']) ? trim($_GET['booking_date']) : '';
$turf_id = isset($_GET['turf_id']) ? trim($_GET['turf_id']) : '';

if (empty($booking_date) || empty($turf_id)) {
    echo json_encode(['success' => false, 'error' => 'missing_parameters', 'message' => 'Both date and turf ID are required.']);
    exit;
}

try {
    // 1. Determine day of week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    $day_of_week = date('w', strtotime($booking_date));

    // 2. Fetch standard booked slots for this turf + date
    $stmt_booked = $pdo->prepare("SELECT time_slot, status FROM bookings WHERE turf_id = ? AND booking_date = ? AND status != 'Cancelled'");
    $stmt_booked->execute([$turf_id, $booking_date]);
    $booked_rows = $stmt_booked->fetchAll();
    
    $booked_slots = [];
    foreach ($booked_rows as $row) {
        $booked_slots[] = $row['time_slot'];
    }

    // 3. Fetch permanent/locked slots for this day of week
    $stmt_perm = $pdo->prepare("SELECT time_slot, title FROM permanent_bookings WHERE turf_id = ? AND day_of_week = ?");
    $stmt_perm->execute([$turf_id, $day_of_week]);
    $perm_rows = $stmt_perm->fetchAll();

    $perm_slots = [];
    foreach ($perm_rows as $row) {
        $perm_slots[$row['time_slot']] = $row['title'];
    }

    // 4. Generate all slots (10:00 AM to 11:00 PM in 1-hour increments)
    $slots_data = [];
    $start_hour = 10;
    $end_hour = 23;

    for ($hour = $start_hour; $hour < $end_hour; $hour++) {
        $start_ampm = $hour >= 12 ? 'PM' : 'AM';
        $sh = $hour % 12;
        if ($sh === 0) $sh = 12;
        $sh_str = sprintf('%02d:00 %s', $sh, $start_ampm);

        $next_hour = $hour + 1;
        $end_ampm = $next_hour >= 12 ? 'PM' : 'AM';
        $eh = $next_hour % 12;
        if ($eh === 0) $eh = 12;
        $eh_str = sprintf('%02d:00 %s', $eh, $end_ampm);

        $slot_string = "{$sh_str} - {$eh_str}";

        // Check rush status: 06:00 PM to 11:00 PM are peak hours (6 PM starts at hour 18)
        $is_peak = ($hour >= 18 && $hour < 23);
        $traffic_label = $is_peak ? "Peak Rush Hour" : "Low Traffic Hour";
        $traffic_class = $is_peak ? "text-[#FF6F00]" : "text-green-500";

        $status = "available";
        $locked_by = null;

        if (isset($perm_slots[$slot_string])) {
            $status = "permanent";
            $locked_by = $perm_slots[$slot_string];
        } elseif (in_search($slot_string, $booked_slots)) {
            $status = "booked";
        }

        $slots_data[] = [
            'value' => $slot_string,
            'label' => $slot_string,
            'status' => $status,
            'traffic_label' => $traffic_label,
            'traffic_class' => $traffic_class,
            'is_peak' => $is_peak,
            'locked_by' => $locked_by
        ];
    }

    echo json_encode([
        'success' => true,
        'booking_date' => $booking_date,
        'turf_id' => $turf_id,
        'slots' => $slots_data
    ]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'database_error', 'message' => $e->getMessage()]);
}

// Inline search helper because in_array is standard
function in_search($needle, $haystack) {
    return in_array($needle, $haystack);
}
?>
