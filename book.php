<?php
/**
 * TurfBook Booking Controller (Ajax Endpoint)
 * Handles booking requests, checks double booking, validates on backend, and returns JSON.
 */

header('Content-Type: application/json');
require_once 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'error' => 'invalid_request_method']);
    exit;
}

// Retrieve values
$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$phone = isset($_POST['phone']) ? trim($_POST['phone']) : '';
$booking_date = isset($_POST['booking_date']) ? trim($_POST['booking_date']) : '';
$time_slot = isset($_POST['time_slot']) ? trim($_POST['time_slot']) : '';
$turf_id = isset($_POST['turf_id']) ? trim($_POST['turf_id']) : '';

// 1. Validate inputs (backend rules)
if (strlen($name) < 2) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'name', 'message' => 'Name must be at least 2 characters.']);
    exit;
}

// Phone must be exactly 11 digits and start with '01'
if (!preg_match('/^01\d{9}$/', $phone)) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'phone', 'message' => 'Phone number must be exactly 11 digits starting with 01.']);
    exit;
}

// Date parsing and today validation
if (empty($booking_date)) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'booking_date', 'message' => 'Please select a date.']);
    exit;
}

$today = date('Y-m-d');
if ($booking_date < $today) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'booking_date', 'message' => 'Booking date cannot be in the past.']);
    exit;
}

// Validate time slot is of generated format
if (empty($time_slot)) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'time_slot', 'message' => 'Please select a valid time slot.']);
    exit;
}

if (empty($turf_id)) {
    echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'turf_id', 'message' => 'Please select a valid sports turf pitch.']);
    exit;
}

try {
    // Check if turf exists
    $turf_stmt = $pdo->prepare("SELECT id, name FROM turfs WHERE id = ?");
    $turf_stmt->execute([$turf_id]);
    $turf = $turf_stmt->fetch();
    if (!$turf) {
        echo json_encode(['success' => false, 'error' => 'validation', 'field' => 'turf_id', 'message' => 'The selected turf does not exist.']);
        exit;
    }

    // Determine day of the week for permanent reservation checks
    $day_of_week = date('w', strtotime($booking_date));

    // A. Check for permanent/locked spots
    $perm_check = $pdo->prepare("SELECT title FROM permanent_bookings WHERE turf_id = ? AND day_of_week = ? AND time_slot = ?");
    $perm_check->execute([$turf_id, $day_of_week, $time_slot]);
    $perm_match = $perm_check->fetch();

    if ($perm_match) {
        echo json_encode([
            'success' => false, 
            'error' => 'permanent_reserved', 
            'field' => 'time_slot',
            'message' => 'This slot is standardly reserved for long-term academy leagues (' . htmlspecialchars($perm_match['title']) . ').'
        ]);
        exit;
    }

    // B. Double-booking check strictly per turf_id
    $check_stmt = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE turf_id = ? AND booking_date = ? AND time_slot = ? AND status != 'Cancelled'");
    $check_stmt->execute([$turf_id, $booking_date, $time_slot]);
    $count = $check_stmt->fetchColumn();

    if ($count > 0) {
        echo json_encode(['success' => false, 'error' => 'slot_taken']);
        exit;
    }

    // 3. Insert transactionally
    $insert_stmt = $pdo->prepare("INSERT INTO bookings (turf_id, name, phone, booking_date, time_slot, status) VALUES (?, ?, ?, ?, ?, 'Pending')");
    $insert_stmt->execute([$turf_id, $name, $phone, $booking_date, $time_slot]);

    echo json_encode(['success' => true]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'server', 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
