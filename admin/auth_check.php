<?php
/**
 * TurfBook Admin Authentication Checks
 * Included on all administrative pages to prevent unauthorized access.
 */
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (empty($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}
?>
