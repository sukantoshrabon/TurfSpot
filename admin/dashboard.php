<?php
/**
 * TurfBook Secure Administrative & Partner Dashboard Portal
 * Multi-Vendor Multi-Tier access control (Super Admin vs Turf Owner).
 */
require_once 'auth_check.php';
require_once '../db_connect.php';

date_default_timezone_set('Asia/Dhaka');
$todayDate = date('Y-m-d');

$admin_role = isset($_SESSION['admin_role']) ? $_SESSION['admin_role'] : 'owner';
$admin_id = isset($_SESSION['admin_id']) ? intval($_SESSION['admin_id']) : 0;
$admin_username = isset($_SESSION['admin_username']) ? $_SESSION['admin_username'] : 'Staff';

$owner_turfs = [];
$owner_turf_ids = [];

try {
    // 1. Fetch relevant turf data based on user clearance level
    if ($admin_role === 'owner') {
        // Find owner's registered venues
        $stmt_turfs = $pdo->prepare("SELECT * FROM turfs WHERE owner_id = ?");
        $stmt_turfs->execute([$admin_id]);
        $owner_turfs = $stmt_turfs->fetchAll();
        
        foreach ($owner_turfs as $ot) {
            $owner_turf_ids[] = $ot['id'];
        }
    } else {
        // Super Admin fetches all listings
        $stmt_all_turfs = $pdo->query("SELECT t.*, o.name as owner_name FROM turfs t JOIN owners o ON t.owner_id = o.id");
        $owner_turfs = $stmt_all_turfs->fetchAll();
    }

    // 2. Compute dynamic KPIs strictly based on scope
    if ($admin_role === 'owner') {
        if (empty($owner_turf_ids)) {
            $totalToday = 0;
            $pendingToday = 0;
            $confirmedToday = 0;
            $estimated_revenue = 0;
        } else {
            $placeholder = implode(',', array_fill(0, count($owner_turf_ids), '?'));
            
            // Stats Today Bookings
            $stmt1 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ? AND turf_id IN ($placeholder)");
            $stmt1->execute(array_merge([$todayDate], $owner_turf_ids));
            $totalToday = $stmt1->fetchColumn();

            // Stats Pending Today
            $stmt2 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ? AND status = 'Pending' AND turf_id IN ($placeholder)");
            $stmt2->execute(array_merge([$todayDate], $owner_turf_ids));
            $pendingToday = $stmt2->fetchColumn();

            // Stats Confirmed Today
            $stmt3 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ? AND status = 'Confirmed' AND turf_id IN ($placeholder)");
            $stmt3->execute(array_merge([$todayDate], $owner_turf_ids));
            $confirmedToday = $stmt3->fetchColumn();

            // Stats revenue (sum hourly rate for all confirmed bookings)
            $stmt_rev = $pdo->prepare("SELECT SUM(t.hourly_rate) FROM bookings b JOIN turfs t ON b.turf_id = t.id WHERE b.status = 'Confirmed' AND t.owner_id = ?");
            $stmt_rev->execute([$admin_id]);
            $estimated_revenue = intval($stmt_rev->fetchColumn());
        }
    } else {
        // Super Admin Global KPIs
        $stmt1 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ?");
        $stmt1->execute([$todayDate]);
        $totalToday = $stmt1->fetchColumn();

        $stmt2 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ? AND status = 'Pending'");
        $stmt2->execute([$todayDate]);
        $pendingToday = $stmt2->fetchColumn();

        $stmt3 = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE booking_date = ? AND status = 'Confirmed'");
        $stmt3->execute([$todayDate]);
        $confirmedToday = $stmt3->fetchColumn();

        $stmt_rev = $pdo->query("SELECT SUM(t.hourly_rate) FROM bookings b JOIN turfs t ON b.turf_id = t.id WHERE b.status = 'Confirmed'");
        $estimated_revenue = intval($stmt_rev->fetchColumn());
    }

    // 3. Fetch Bookings list with Turf names
    if ($admin_role === 'owner') {
        $stmt_list = $pdo->prepare("SELECT b.*, t.name as turf_name, t.hourly_rate FROM bookings b JOIN turfs t ON b.turf_id = t.id WHERE t.owner_id = ? ORDER BY b.booking_date ASC, b.time_slot ASC");
        $stmt_list->execute([$admin_id]);
        $bookings = $stmt_list->fetchAll();
    } else {
        $stmt_list = $pdo->query("SELECT b.*, t.name as turf_name, t.hourly_rate, o.name as owner_name FROM bookings b JOIN turfs t ON b.turf_id = t.id JOIN owners o ON t.owner_id = o.id ORDER BY b.booking_date ASC, b.time_slot ASC");
        $bookings = $stmt_list->fetchAll();
    }

    // 4. Handle Super Admin actions: Adding or editing Turf base listings
    $action_message = '';
    if ($admin_role === 'super' && $_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action_create_turf'])) {
        $new_id = trim($_POST['id']);
        $new_owner_id = intval($_POST['owner_id']);
        $new_name = trim($_POST['name']);
        $new_location = trim($_POST['location']);
        $new_map_id = trim($_POST['map_element_id']);
        $new_dimensions = trim($_POST['dimensions']);
        $new_rate = intval($_POST['hourly_rate']);
        $new_desc = trim($_POST['description']);
        $new_group = trim($_POST['venue_group']);
        $new_amenities = trim($_POST['amenities']);

        if (!empty($new_id) && !empty($new_name) && $new_rate > 0) {
            $insert_turf = $pdo->prepare("INSERT INTO turfs (id, owner_id, name, location, map_element_id, dimensions, hourly_rate, description, amenities, venue_group) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE hourly_rate = VALUES(hourly_rate), description = VALUES(description), name = VALUES(name), dimensions = VALUES(dimensions)");
            $insert_turf->execute([$new_id, $new_owner_id, $new_name, $new_location, $new_map_id, $new_dimensions, $new_rate, $new_desc, $new_amenities, $new_group]);
            $action_message = '🛡️ Turf list configured/updated successfully.';
            // Refresh counts
            header('Location: dashboard.php?msg=success');
            exit;
        } else {
            $action_message = '⚠️ Input validation exception. Empty fields found.';
        }
    }

} catch (PDOException $e) {
    die("Database transaction failed during statistics extraction: " . $e->getMessage());
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TurfBook - Multi-Level Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="admin-style.css">
    <style>
        /* Modern dashboard upgrades & fallback overrides */
        :root {
            --primary: #1B5E20;
            --primary-light: #4caf50;
            --accent: #FF6F00;
            --dark: #1F2937;
            --light: #F9FAFB;
            --border: #E5E7EB;
        }

        body {
            font-family: 'Poppins', sans-serif;
            background-color: var(--light);
            margin: 0;
            padding: 0;
            color: var(--dark);
        }

        .header {
            background-color: #FFFFFF;
            border-bottom: 1px solid var(--border);
            padding: 15px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .header-brand {
            font-size: 20px;
            font-weight: 800;
            text-transform: uppercase;
            color: var(--primary);
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .header-brand span {
            color: var(--accent);
        }

        .badge-role {
            font-size: 9px;
            font-weight: 800;
            text-transform: uppercase;
            background-color: #e0f2fe;
            color: #0369a1;
            padding: 3px 8px;
            border-radius: 4px;
            letter-spacing: 0.5px;
        }

        .badge-role.super {
            background-color: #fef3c7;
            color: #b45309;
        }

        .container {
            max-width: 1250px;
            margin: 30px auto;
            padding: 0 25px;
        }

        .welcome-section {
            background: linear-gradient(135deg, #0f3813 0%, var(--primary) 100%);
            border-radius: 12px;
            padding: 30px;
            color: #FFFFFF;
            margin-bottom: 25px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .welcome-section h1 {
            font-size: 24px;
            margin: 0 0 8px 0;
            font-weight: 700;
        }

        .welcome-section p {
            margin: 0;
            font-size: 13px;
            opacity: 0.85;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: #FFFFFF;
            border-radius: 12px;
            padding: 24px;
            border: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 1px 3px rgba(0,0,0,0.02);
            transition: transform 0.2s;
        }

        .stat-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
        }

        .stat-card h3 {
            font-size: 12px;
            text-transform: uppercase;
            color: #6B7280;
            margin: 0 0 6px 0;
            font-weight: 700;
            letter-spacing: 0.5px;
        }

        .stat-value {
            font-size: 28px;
            font-weight: 800;
            color: var(--dark);
        }

        .stat-icon-circled {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background-color: #F3F4F6;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
        }

        .panel-card {
            background: #FFFFFF;
            border-radius: 12px;
            border: 1px solid var(--border);
            box-shadow: 0 1px 3px rgba(0,0,0,0.02);
            margin-bottom: 30px;
            overflow: hidden;
        }

        .panel-card-header {
            padding: 20px 24px;
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #FAFBFB;
        }

        .panel-card-title {
            font-size: 15px;
            font-weight: 700;
            text-transform: uppercase;
            color: var(--dark);
            margin: 0;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
        }

        th {
            background-color: #F9FAFB;
            color: #4B5563;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            padding: 14px 20px;
            border-bottom: 1px solid var(--border);
            letter-spacing: 0.5px;
        }

        td {
            padding: 15px 20px;
            border-bottom: 1px solid var(--border);
            font-size: 13px;
            color: #374151;
        }

        tr:last-child td {
            border-bottom: none;
        }

        .badge-status {
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            padding: 3px 8px;
            border-radius: 4px;
        }

        .badge-status.pending {
            background-color: #fef3c7;
            color: #d97706;
        }

        .badge-status.confirmed {
            background-color: #d1fae5;
            color: #059669;
        }

        .badge-status.cancelled {
            background-color: #fee2e2;
            color: #dc2626;
        }

        .btn-action {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            font-size: 11px;
            font-weight: 700;
            padding: 6px 12px;
            border-radius: 6px;
            text-decoration: none;
            transition: all 0.2s ease;
            cursor: pointer;
        }

        .btn-action.confirm {
            background-color: #10B981;
            color: #FFFFFF;
        }

        .btn-action.confirm:hover {
            background-color: #059669;
        }

        .btn-action.cancel {
            background-color: #EF4444;
            color: #FFFFFF;
            margin-left: 6px;
        }

        .btn-action.cancel:hover {
            background-color: #DC2626;
        }

        .empty-row {
            text-align: center;
            padding: 40px;
            color: #9CA3AF;
        }

        .form-grid-m {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            padding: 20px;
        }

        .form-control-m {
            display: flex;
            flex-direction: column;
            gap: 5px;
        }

        .form-control-m label {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            color: #4B5563;
        }

        .form-control-m input, .form-control-m select, .form-control-m textarea {
            padding: 10px;
            font-size: 13px;
            border: 1px solid var(--border);
            border-radius: 6px;
            background: #FAFAFA;
            font-family: inherit;
        }

        .form-control-m input:focus, .form-control-m select:focus {
            outline: none;
            border-color: var(--primary);
            background: #FFFFFF;
        }
    </style>
</head>
<body>

    <!-- Header Navigation -->
    <header class="header">
        <div class="header-brand">
            Turf<span>Book</span> Dashboard
        </div>
        <div style="display: flex; align-items: center; gap: 16px;">
            <span class="user-info" style="font-size: 13px; color: #4B5563;">
                 👤 Active user: <strong><?= htmlspecialchars($admin_username) ?></strong> 
                 <span class="badge-role <?= $admin_role === 'super' ? 'super' : '' ?>"><?= $admin_role ?> admin</span>
            </span>
            <a href="logout.php" style="font-size:12px; font-weight:700; background:#f3f4f6; color:#4B5563; border: 1px solid #d1d5db; border-radius: 6px; padding: 6px 12px;">Logout</a>
        </div>
    </header>

    <div class="container">
        
        <!-- Welcome banner -->
        <div class="welcome-section">
            <h1>Workspace Terminal Gate</h1>
            <p>
                <?php if ($admin_role === 'super'): ?>
                    Master Platform Access. You are monitoring <strong>global scheduler streams</strong>, financials, and multi-vendor turf complex listings in Bangladesh.
                <?php else: ?>
                    Partner Panel for <strong><?= htmlspecialchars($_SESSION['owner_name'] ?? 'Turf Owner') ?></strong>. Monitoring specific indoor court bookings and pending approvals.
                <?php endif; ?>
            </p>
        </div>

        <!-- 4 KPI Metrics boxes -->
        <div class="stats-grid">
            <div class="stat-card">
                <div>
                    <h3>Today's Reservations</h3>
                    <div class="stat-value"><?= number_format($totalToday) ?></div>
                </div>
                <div class="stat-icon-circled" style="color:#1E40AF; background:#DBEAFE;">📅</div>
            </div>

            <div class="stat-card">
                <div>
                    <h3>Pending Requests</h3>
                    <div class="stat-value" style="color:var(--accent);"><?= number_format($pendingToday) ?></div>
                </div>
                <div class="stat-icon-circled" style="color:#B45309; background:#FEF3C7;">⏳</div>
            </div>

            <div class="stat-card">
                <div>
                    <h3>Confirmed Matches</h3>
                    <div class="stat-value" style="color:#10B981;"><?= number_format($confirmedToday) ?></div>
                </div>
                <div class="stat-icon-circled" style="color:#065F46; background:#D1FAE5;">✅</div>
            </div>

            <div class="stat-card">
                <div>
                    <h3>Estimated Sales</h3>
                    <div class="stat-value">৳<?= number_format($estimated_revenue) ?></div>
                </div>
                <div class="stat-icon-circled" style="color:#047857; background:#ECFDF5;">💰</div>
            </div>
        </div>

        <!-- MAIN TABLE ROWS - ALL ACTIVE VENUE BOOKINGS -->
        <div class="panel-card">
            <div class="panel-card-header">
                <h2 class="panel-card-title">📖 Booking Request Stream</h2>
                <span style="font-size:11px; font-weight:700; color:#6B7280; font-family: monospace;">Total Count: <?= count($bookings) ?> Row(s)</span>
            </div>
            
            <div style="overflow-x: auto;">
                <table>
                    <thead>
                        <tr>
                            <th>Guest/Captain Name</th>
                            <th>Primary Contact</th>
                            <th>Court & Pitch</th>
                            <th>Date Selected</th>
                            <th>Hourly Time Slot</th>
                            <th>Hourly Rate</th>
                            <?php if ($admin_role === 'super'): ?><th>Vendor Owner</th><?php endif; ?>
                            <th>Status Flag</th>
                            <th style="text-align:right;">Access Controls</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php if (empty($bookings)): ?>
                            <tr>
                                <td colspan="<?= $admin_role === 'super' ? 9 : 8 ?>" class="empty-row">
                                    <div style="font-size: 28px; margin-bottom: 10px;">⛳</div>
                                    <strong>No reservations logged in scope.</strong>
                                    <p style="font-size:11px; color:#9CA3AF; margin-top:4px;">When clients submit match slots on the homepage, they show up here instantly.</p>
                                </td>
                            </tr>
                        <?php else: ?>
                            <?php foreach ($bookings as $b): ?>
                                <tr>
                                    <td><strong><?= htmlspecialchars($b['name']) ?></strong></td>
                                    <td><code><?= htmlspecialchars($b['phone']) ?></code></td>
                                    <td>
                                        <span style="font-weight:600; color:var(--primary); background:#e8f5e9; padding:2px 8px; border-radius:4px; font-size:11px;">
                                            <?= htmlspecialchars($b['turf_name']) ?>
                                        </span>
                                    </td>
                                    <td>
                                        <span style="<?= $b['booking_date'] === $todayDate ? 'color:#1B5E20; font-weight:700;' : '' ?>">
                                            <?= date('F d, Y', strtotime($b['booking_date'])) ?>
                                            <?= $b['booking_date'] === $todayDate ? ' (Today)' : '' ?>
                                        </span>
                                    </td>
                                    <td><strong><?= htmlspecialchars($b['time_slot']) ?></strong></td>
                                    <td><strong>৳<?= number_format($b['hourly_rate']) ?></strong></td>
                                    <?php if ($admin_role === 'super'): ?>
                                        <td><span style="color:#2563EB; font-weight:550; font-size:12px;"><?= htmlspecialchars($b['owner_name']) ?></span></td>
                                    <?php endif; ?>
                                    <td>
                                        <?php if ($b['status'] === 'Pending'): ?>
                                            <span class="badge-status pending">⏳ Pending</span>
                                        <?php elseif ($b['status'] === 'Confirmed'): ?>
                                            <span class="badge-status confirmed">🟢 Confirmed</span>
                                        <?php else: ?>
                                            <span class="badge-status cancelled">🔴 Cancelled</span>
                                        <?php endif; ?>
                                    </td>
                                    <td style="text-align:right; white-space:nowrap;">
                                        <?php if ($b['status'] === 'Pending'): ?>
                                            <a href="confirm.php?id=<?= $b['id'] ?>" class="btn-action confirm">✓ Approve</a>
                                        <?php endif; ?>
                                        <a href="delete.php?id=<?= $b['id'] ?>" class="btn-action cancel" onclick="return confirm('Do you really want to cancel or erase this sports reservation?');">✗ Cancel</a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- SECTION: MANAGING TURF LISTINGS (SUPER ADMIN EXCLUSIVE POWER) -->
        <?php if ($admin_role === 'super'): ?>
            <div class="panel-card" style="border-color: #bfdbfe; box-shadow: 0 4px 12px rgba(37,99,235,0.05);">
                <div class="panel-card-header" style="background-color: #eff6ff; border-bottom: 1.5px solid #bfdbfe;">
                    <h2 class="panel-card-title" style="color: #1e40af;">🛡️ Manage Platform Turf Listings (Super Admin Panel)</h2>
                    <span class="badge-role super">Full Registry Writes Enabled</span>
                </div>

                <div style="padding: 24px;">
                    <?php if (!empty($action_message)): ?>
                        <div style="background:#fef3c7; border-left: 4px solid #d97706; padding: 12px; margin-bottom: 15px; border-radius: 4px; font-size: 12px; font-weight: 600; color: #92400e;">
                            <?= htmlspecialchars($action_message) ?>
                        </div>
                    <?php endif; ?>

                    <h3 style="font-size: 13px; text-transform:uppercase; font-weight:700; margin-bottom:12px; color:#4B5563;">Create or Edit Turf Core Coordinates:</h3>
                    
                    <form action="dashboard.php" method="POST" style="background: #FAFBFB; border: 1px solid var(--border); border-radius: 8px; margin-bottom: 24px;">
                        <input type="hidden" name="action_create_turf" value="1">
                        <div class="form-grid-m">
                            <div class="form-control-m">
                                <label for="id">Unique ID Key (Alpha-Numeric)</label>
                                <input type="text" id="id" name="id" placeholder="e.g. mirpur_alpha or gulshan_beta" required>
                            </div>
                            <div class="form-control-m">
                                <label for="owner_id">Select Vendor Owner</label>
                                <select id="owner_id" name="owner_id" required>
                                    <option value="1">Jubayer Hasan Munna (ID 1)</option>
                                    <option value="2">Jubayer Hasan Munna (ID 2)</option>
                                    <option value="3">Tanvirul Islam Tanim (ID 3)</option>
                                </select>
                            </div>
                            <div class="form-control-m">
                                <label for="name">Sports Turf Name</label>
                                <input type="text" id="name" name="name" placeholder="Elite Arena A (5-a-side)" required>
                            </div>
                            <div class="form-control-m">
                                <label for="venue_group">Venue Group Category</label>
                                <select id="venue_group" name="venue_group" required>
                                    <option value="mirpur">mirpur</option>
                                    <option value="gulshan">gulshan</option>
                                    <option value="dhanmondi">dhanmondi</option>
                                </select>
                            </div>
                            <div class="form-control-m">
                                <label for="hourly_rate">Rate Cost per hour (BDT)</label>
                                <input type="number" id="hourly_rate" name="hourly_rate" placeholder="1200" required>
                            </div>
                            <div class="form-control-m">
                                <label for="dimensions">Court Dimensions Scale</label>
                                <input type="text" id="dimensions" name="dimensions" placeholder="e.g. 35m x 18m" required>
                            </div>
                            <div class="form-control-m">
                                <label for="map_element_id">Blueprint Target ID</label>
                                <select id="map_element_id" name="map_element_id" required>
                                    <option value="alpha">alpha (Hangar Top-Left)</option>
                                    <option value="beta">beta (Hangar Right-Side)</option>
                                    <option value="gamma">gamma (Hangar Bottom-Left)</option>
                                </select>
                            </div>
                            <div class="form-control-m">
                                <label for="location">Physical Street Address</label>
                                <input type="text" id="location" name="location" placeholder="Sector 10, Mirpur, Dhaka" required>
                            </div>
                            <div class="form-control-m" style="grid-column: 1 / -1;">
                                <label for="amenities">Inclusive Amenities (Comma separated)</label>
                                <input type="text" id="amenities" name="amenities" placeholder="HD Floodlights, Dugout, Free Water, Bibs, Lockers" required>
                            </div>
                            <div class="form-control-m" style="grid-column: 1 / -1;">
                                <label for="description">Detailed Description Text</label>
                                <textarea id="description" name="description" rows="2" placeholder="Tell customers about the high quality portuguese monofilament grass, boundary rails, nets, etc." required></textarea>
                            </div>
                        </div>
                        <div style="background:#F3F4F6; padding: 12px 20px; border-top:1px solid var(--border); display:flex; justify-content:flex-end;">
                            <button type="submit" style="background:#2563EB; border:none; padding:10px 24px; color:white; font-weight:700; border-radius:6px; cursor:pointer; font-size:12px;">
                                🛡️ Apply Configuration / Save Pitch Row
                            </button>
                        </div>
                    </form>

                    <h3 style="font-size: 13px; text-transform:uppercase; font-weight:700; margin-bottom:12px; color:#4B5563;">Active Platform Court Registry:</h3>
                    <div style="overflow-x:auto;">
                        <table style="border:1px solid #E5E7EB; border-radius:8px;">
                            <thead>
                                <tr style="background:#F9FAFB;">
                                    <th>Registry ID</th>
                                    <th>Court Name</th>
                                    <th>Complex Group</th>
                                    <th>Registered Owner</th>
                                    <th>Scale Sizes</th>
                                    <th>Floor Hourly Price</th>
                                    <th>Inclusive Amenity tags</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($owner_turfs as $ot): ?>
                                    <tr>
                                        <td><code><?= htmlspecialchars($ot['id']) ?></code></td>
                                        <td><strong><?= htmlspecialchars($ot['name']) ?></strong></td>
                                        <td><span style="font-size: 10px; font-weight: bold; text-transform: uppercase; background:#f4f4f5; color:#3f3f46; padding: 2px 6px; border-radius: 4px;"><?= htmlspecialchars($ot['venue_group']) ?></span></td>
                                        <td><span style="font-weight: 550; color:#424242;"><?= htmlspecialchars($ot['owner_name'] ?? 'Mehedi Hasan') ?></span></td>
                                        <td><code><?= htmlspecialchars($ot['dimensions']) ?></code></td>
                                        <td><strong style="color:var(--primary);">৳<?= number_for_short($ot['hourly_rate']) ?>/hr</strong></td>
                                        <td>
                                            <div style="display:flex; flex-wrap:wrap; gap:3px; max-width: 250px;">
                                                <?php foreach (explode(',', $ot['amenities']) as $am): ?>
                                                    <span style="font-size:9px; background:#eff6ff; color:#1e40af; border:0.5px solid #bfdbfe; padding:1px 4px; border-radius:3px;"><?= htmlspecialchars(trim($am)) ?></span>
                                                <?php endforeach; ?>
                                            </div>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        <?php endif; ?>

    </div>

    <!-- Footer -->
    <footer style="margin-top: 80px; padding: 25px 0; background: #FFFFFF; border-top: 1px solid var(--border);">
        <div class="container" style="text-align: center; color: #6B7280; font-size: 12px;">
            <p>© <?= date('Y') ?> TurfBook Bangladesh Ltd. | Standard Secure Admin Console Directory Panel.</p>
        </div>
    </footer>

</body>
</html>
<?php
// Rate formatting helper
function number_for_short($rate) {
    return number_format($rate);
}
?>
