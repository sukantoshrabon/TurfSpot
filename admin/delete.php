<?php
/**
 * TurfBook Secure Cancellation / Deletion Controller
 * Ensures that the logged-in owner or admin has permission to cancel the specified booking.
 */
require_once 'auth_check.php';
require_once '../db_connect.php';

$id = isset($_GET['id']) ? filter_var($_GET['id'], FILTER_VALIDATE_INT) : 0;
$admin_role = isset($_SESSION['admin_role']) ? $_SESSION['admin_role'] : 'owner';
$admin_id = isset($_SESSION['admin_id']) ? intval($_SESSION['admin_id']) : 0;

if ($id && $id > 0) {
    try {
        // Fetch booking with turf owner details to assess authorization
        $stmt_check = $pdo->prepare("SELECT b.*, t.owner_id FROM bookings b JOIN turfs t ON b.turf_id = t.id WHERE b.id = ?");
        $stmt_check->execute([$id]);
        $booking = $stmt_check->fetch();

        if ($booking) {
            // Verify access rules
            if ($admin_role === 'super' || intval($booking['owner_id']) === $admin_id) {
                // Safely delete or mark cancelled transactionally (we delete to clean slots)
                $stmt_del = $pdo->prepare("DELETE FROM bookings WHERE id = ?");
                $stmt_del->execute([$id]);
            } else {
                // Silently block unauthorized cancellation
                header('Location: dashboard.php?err=unauthorized');
                exit;
            }
        }
    } catch (PDOException $e) {
        die("Cancellation processing exception: " . $e->getMessage());
    }
}

header('Location: dashboard.php?msg=cancelled');
exit;
