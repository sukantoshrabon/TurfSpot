<?php
/**
 * TurfBook Landing Page
 * Dynamic Multi-Vendor Sports Pavilions, Interactive Floor Plan, Availability Analytics Dashboard.
 */
require_once 'db_connect.php';

try {
    // Fetch all active pitches and owner details from MySQL
    $stmt = $pdo->query("SELECT t.*, o.name as owner_name, o.contact as owner_contact FROM turfs t INNER JOIN owners o ON t.owner_id = o.id ORDER BY t.venue_group, t.id");
    $all_records = $stmt->fetchAll();
    
    // Group active turfs by location venue key
    $venues = [];
    foreach ($all_records as $row) {
        $v_group = $row['venue_group'];
        if (!isset($venues[$v_group])) {
            $venues[$v_group] = [
                'id' => $v_group,
                'name' => ($v_group === 'mirpur') ? 'Mirpur SportDome' : (($v_group === 'gulshan') ? 'Gulshan Arena House' : 'Dhanmondi Futsal Center'),
                'location' => $row['location'],
                'owner' => $row['owner_name'],
                'owner_contact' => $row['owner_contact'],
                'logo' => ($v_group === 'mirpur') ? '🏟️' : (($v_group === 'gulshan') ? '🌟' : '⚡'),
                'rating' => ($v_group === 'mirpur') ? '4.9' : (($v_group === 'gulshan') ? '4.8' : '4.7'),
                'turfs' => []
            ];
        }
        $venues[$v_group]['turfs'][] = $row;
    }
    
    // Handle query for JSON client-side serialization
    $venues_json = json_encode($venues);
} catch (PDOException $e) {
    die("Database or configuration initialization error: " . $e->getMessage());
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TurfBook - Multi-Vendor Football Turf Platform</title>
    <!-- Google Fonts & Style -->
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <style>
        /* Modern aesthetic upgrades over simple style.css */
        :root {
            --bg-dark-accent: #113f15;
            --emerald-light: #a7f3d0;
            --emerald-dark: #064e3b;
        }

        body {
            background-color: #f3f4f6;
        }

        /* Hero styling */
        .hero {
            height: 55vh;
            min-height: 380px;
        }
        
        /* Master Layout Container */
        .platform-grid {
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            gap: 30px;
            margin-bottom: 60px;
        }

        @media (max-width: 992px) {
            .platform-grid {
                grid-template-columns: 1fr;
            }
        }

        /* Segment tabs for Venues selection */
        .venue-selector-container {
            background: #FFFFFF;
            border-radius: 16px;
            padding: 24px;
            border: 1px solid var(--border-color);
            margin-bottom: 24px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .venue-selector-title {
            font-size: 13px;
            text-transform: uppercase;
            font-weight: 800;
            letter-spacing: 1.2px;
            color: var(--accent-color);
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .venue-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
            margin-top: 12px;
        }

        .venue-btn {
            background: #FAFAFA;
            border: 1px solid #E5E7EB;
            border-radius: 12px;
            padding: 16px;
            text-align: left;
            cursor: pointer;
            transition: all 0.25s ease;
            position: relative;
        }

        .venue-btn.active {
            background: #eefdf2;
            border-color: var(--primary-color);
            box-shadow: 0 0 12px rgba(27, 94, 32, 0.15);
        }

        .venue-btn-title {
            font-size: 13px;
            font-weight: 700;
            text-transform: uppercase;
            color: var(--text-color);
            display: block;
        }

        .venue-btn-loc {
            font-size: 11px;
            color: var(--text-muted);
            display: block;
            margin-top: 4px;
        }

        .venue-badge {
            background: #D1FAE5;
            color: #065F46;
            font-size: 9px;
            font-weight: 800;
            padding: 2px 6px;
            border-radius: 4px;
            float: right;
        }

        /* SVG Blueprint styling */
        .hangar-box {
            background: var(--bg-dark-accent);
            border-radius: 16px;
            padding: 24px;
            position: relative;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            color: #FFFFFF;
            margin-bottom: 24px;
        }

        .hangar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(255,255,255,0.15);
            padding-bottom: 12px;
            margin-bottom: 16px;
        }

        .hangar-header h3 {
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .svg-map-wrapper {
            width: 100%;
            height: auto;
            border: 1px dashed rgba(255,255,255,0.25);
            border-radius: 8px;
            background: #0d2e11;
            overflow: hidden;
        }

        .court-interactive {
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .court-interactive:hover .pitch-rect {
            fill: #0d5c52 !important;
            stroke: var(--accent-color) !important;
            stroke-width: 1.2px;
        }

        .court-interactive.selected .pitch-rect {
            fill: #1B5E20 !important;
            stroke: var(--accent-color) !important;
            stroke-width: 1.6px;
            filter: drop-shadow(0 0 6px rgba(255,111,0,0.4));
        }

        /* Details Card */
        .specs-card {
            background: #FFFFFF;
            border-radius: 16px;
            padding: 24px;
            border: 1px solid var(--border-color);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .specs-title {
            font-size: 15px;
            font-weight: 700;
            text-transform: uppercase;
            color: var(--primary-color);
            border-bottom: 1.5px solid var(--border-color);
            padding-bottom: 8px;
            margin-bottom: 16px;
        }

        .specs-list {
            list-style: none;
        }

        .specs-list li {
            font-size: 13px;
            margin-bottom: 10px;
            color: #4b5563;
            display: flex;
            justify-content: space-between;
        }

        .specs-list li strong {
            color: var(--text-color);
        }

        .amenity-tag {
            display: inline-block;
            font-size: 11px;
            padding: 2px 8px;
            background: #f3f4f6;
            border: 1px solid #e5e7eb;
            color: #4b5563;
            border-radius: 6px;
            margin-right: 6px;
            margin-top: 6px;
        }

        /* Analytics grid */
        .analytics-pill {
            font-size: 11px;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 5px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .analytics-low {
            background: #ecfdf5;
            color: #047857;
            border: 1px solid #a7f3d0;
        }

        .analytics-peak {
            background: #fff7ed;
            color: #c2410c;
            border: 1px solid #ffedd5;
        }

        /* Availability selector cards */
        .availability-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
            gap: 10px;
            margin-top: 10px;
        }

        .slot-card {
            border: 1px solid var(--border-color);
            background: #FAFAFA;
            border-radius: 8px;
            padding: 10px;
            font-size: 11px;
            text-align: center;
            cursor: pointer;
            transition: all 0.2s ease;
            position: relative;
        }

        .slot-card:hover:not(.disabled) {
            border-color: var(--primary-color);
            background: #f0fdf4;
        }

        .slot-card.selected {
            border-color: var(--accent-color);
            background: #fff7ed;
            box-shadow: 0 0 0 2px var(--accent-color);
        }

        .slot-card.disabled {
            background: #f3f4f6;
            color: #9ca3af;
            border-color: #e5e7eb;
            cursor: not-allowed;
        }

        .traffic-indicator {
            font-size: 9px;
            font-weight: bold;
            display: block;
            margin-top: 4px;
        }

        .slot-card-time {
            font-weight: 700;
            color: #111827;
            display: block;
        }

        .slot-card.disabled .slot-card-time {
            color: #9ca3af;
        }

        form .btn-cta {
            border-radius: 12px;
            padding: 16px;
            font-size: 15px;
            text-transform: uppercase;
            font-weight: 700;
        }
    </style>
</head>
<body>

    <!-- Header Navbar -->
    <header>
        <div class="container nav-container">
            <a href="index.php" class="logo">
                Turf<span>Book</span>
            </a>
            <ul class="nav-links">
                <li><a href="#platform">Interactive Map</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="admin/login.php">Staff Directory</a></li>
            </ul>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <h1 class="hero-title">Book Your Turf. Own The Pitch.</h1>
            <p class="hero-tagline">Bangladesh's premier multi-vendor sports dome network. Select multiple local courts, explore interactive digital floor maps, and reserve slots instantly.</p>
            <button id="ctaScrollButton" class="btn-cta">Explore Interactive Grounds</button>
        </div>
    </section>

    <!-- Platform Section -->
    <section id="platform" class="container" style="margin-top: 40px;">

        <div class="platform-grid">
            
            <!-- LEFT COLUMN: Ground & Interactive SVG Blueprint Specs -->
            <div>
                <!-- Venue selection tabs -->
                <div class="venue-selector-container">
                    <div class="venue-selector-title">
                        <span>📍 Group Category - Choose Indoor Arena Location</span>
                    </div>
                    <p style="font-size: 11px; color:#6b7280; margin-bottom: 12px;">Toggle between locations to update active blueprints, owners, and courts:</p>
                    <div class="venue-grid">
                        <?php 
                        $first_v = true;
                        foreach ($venues as $v): ?>
                            <button type="button" class="venue-btn <?= $first_v ? 'active' : '' ?>" data-venue-id="<?= htmlspecialchars($v['id']) ?>" onclick="switchVenue('<?= htmlspecialchars($v['id']) ?>')">
                                <span class="venue-badge">⭐️ <?= $v['rating'] ?></span>
                                <span class="venue-btn-title"><?= $v['logo'] ?> <?= htmlspecialchars($v['name']) ?></span>
                                <span class="venue-btn-loc"><?= htmlspecialchars($v['location']) ?></span>
                            </button>
                        <?php 
                        $first_v = false;
                        endforeach; ?>
                    </div>
                </div>

                <!-- Interactive Hangar SVG Map -->
                <div class="hangar-box">
                    <div class="hangar-header">
                        <div>
                            <h3 id="current-hangar-title">Mirpur SportDome Ground Layout</h3>
                            <span style="font-size: 11px; opacity: 0.85;">Hangar Layout Plan (Click court to select)</span>
                        </div>
                        <div class="analytics-pill analytics-low" id="traffic-pill">
                            ⚡ Instant Verification
                        </div>
                    </div>

                    <div class="svg-map-wrapper">
                        <!-- Stadium Hangar Layout SVG Blueprint Plan -->
                        <svg viewBox="0 0 100 100" class="w-full" style="width: 100%; border-radius: 4px;">
                            <!-- Boundary Line Grid -->
                            <line x1="2" y1="50" x2="98" y2="50" stroke="#043224" stroke-width="0.3" stroke-dasharray="2" />
                            <line x1="50" y1="2" x2="50" y2="98" stroke="#043224" stroke-width="0.3" stroke-dasharray="2" />
                            
                            <!-- 1. COURT ALPHA (Top-Left 5-a-side) -->
                            <g class="court-interactive selected" id="map-court-alpha" onclick="selectCourt('alpha')">
                                <rect x="5" y="5" width="41" height="41" rx="3" fill="#022c22" stroke="#047857" stroke-width="0.6" class="pitch-rect" />
                                <text x="25.5" y="14" text-anchor="middle" fill="#ffffff" font-size="3" font-weight="900" id="label-court-alpha">ELITE A</text>
                                <text x="25.5" y="20" text-anchor="middle" fill="#34d399" font-size="2.2" font-weight="700">5-a-side</text>
                                
                                <rect x="8" y="26" width="35" height="10" rx="1.5" fill="#04503b" id="badge-rect-alpha" />
                                <text x="25.5" y="32" text-anchor="middle" fill="#a7f3d0" font-size="2.4" font-weight="bold" id="badge-text-alpha">🟢 SELECT COURT</text>
                            </g>

                            <!-- 2. COURT BETA (Right-Side 7-a-side) -->
                            <g class="court-interactive" id="map-court-beta" onclick="selectCourt('beta')">
                                <rect x="51" y="5" width="44" height="90" rx="3" fill="#022c22" stroke="#047857" stroke-width="0.6" class="pitch-rect" />
                                <text x="73" y="16" text-anchor="middle" fill="#ffffff" font-size="3" font-weight="900" id="label-court-beta">CHAMPIONS B</text>
                                <text x="73" y="22" text-anchor="middle" fill="#34d399" font-size="2.2" font-weight="700">7-a-side</text>
                                
                                <rect x="55" y="44" width="36" height="10" rx="1.5" fill="#04503b" id="badge-rect-beta" />
                                <text x="73" y="50" text-anchor="middle" fill="#a7f3d0" font-size="2.4" font-weight="bold" id="badge-text-beta">🟢 SELECT COURT</text>
                            </g>

                            <!-- 3. COURT GAMMA (Bottom-Left Covered Dome) -->
                            <g class="court-interactive" id="map-court-gamma" onclick="selectCourt('gamma')">
                                <rect x="5" y="54" width="41" height="41" rx="3" fill="#022c22" stroke="#047857" stroke-width="0.6" class="pitch-rect" />
                                <text x="25.5" y="63" text-anchor="middle" fill="#ffffff" font-size="3" font-weight="900" id="label-court-gamma">VELOCE DOME C</text>
                                <text x="25.5" y="69" text-anchor="middle" fill="#34d399" font-size="2.2" font-weight="700">5-a-side Dome</text>
                                
                                <rect x="8" y="75" width="35" height="10" rx="1.5" fill="#04503b" id="badge-rect-gamma" />
                                <text x="25.5" y="81" text-anchor="middle" fill="#a7f3d0" font-size="2.4" font-weight="bold" id="badge-text-gamma">🟢 SELECT COURT</text>
                            </g>
                        </svg>
                    </div>
                </div>

                <!-- Selected Turf Details Card -->
                <div class="specs-card">
                    <div class="specs-title">📐 Dedicated Court Specifications</div>
                    <div style="display: flex; flex-direction: column; gap: 15px;">
                        <div>
                            <h4 id="spec-name" style="font-size: 18px; color: var(--primary-color);">Elite Arena A (5-a-side)</h4>
                            <p id="spec-desc" style="font-size: 13px; color: var(--text-muted); margin-top:6px; line-height:1.5;">Premium Portuguese imported synthetic grass with high elasticity padding. Match-ready LED stadium lighting overlays.</p>
                        </div>
                        <ul class="specs-list">
                            <li><span>Dimension Scale:</span> <strong id="spec-dim">35m x 18m (Standard)</strong></li>
                            <li><span>Shift Floor Rate:</span> <strong id="spec-rate" style="color:var(--primary-color);">৳1,200/hour Flat Fee</strong></li>
                            <li><span>Registered Owner:</span> <strong id="spec-owner">Jubayer Hasan Munna</strong></li>
                            <li><span>Owner Hotline:</span> <strong id="spec-phone">+880 1712-345678</strong></li>
                        </ul>
                        <div>
                            <span style="font-size: 11px; font-weight:700; color:#374151; display:block;">Inclusive Pitch Facilities:</span>
                            <div id="spec-amenities" style="margin-top: 4px;">
                                <span class="amenity-tag">HD Floodlights</span>
                                <span class="amenity-tag">Comfort Dugout</span>
                                <span class="amenity-tag">Free Water</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- RIGHT COLUMN: Booking Form & Realtime availability -->
            <div>
                <div class="booking-section" style="width:100%; max-width:100%; margin-bottom: 0;">
                    <div style="border-bottom: 1px solid var(--border-color); padding-bottom:12px; margin-bottom:20px;">
                        <h2 style="font-size: 20px; color: var(--primary-color); display:flex; align-items:center; gap:8px;">⚽ Reserved Pitch Request</h2>
                        <p style="font-size:12px; color: var(--text-muted);">Fill details & submit. Secure double-booking protection enabled.</p>
                    </div>

                    <!-- Ajax Status Feedback alerts -->
                    <div id="formErrors" class="alert-error hidden"></div>
                    <div id="formSuccess" class="alert-success hidden">
                        <div class="success-icon">⚽</div>
                        <h3>Booking Request Received!</h3>
                        <p>We've captured your reservation. Our desk staff will call you on your phone shortly to verify matching terms.</p>
                    </div>

                    <form id="bookingForm" method="POST" action="book.php">
                        <!-- Hidden inputs for selected turf -->
                        <input type="hidden" id="turf_id_input" name="turf_id" value="mirpur_alpha">

                        <div class="form-group">
                            <label for="name">Guest Captain Name</label>
                            <input type="text" id="name" name="name" placeholder="Enter full name" required minlength="2">
                        </div>

                        <div class="form-group">
                            <label for="phone">Phone Contact (starts with 01)</label>
                            <input type="tel" id="phone" name="phone" placeholder="e.g. 0171234567" required pattern="^01[0-9]{9}$">
                        </div>

                        <div class="form-group" style="margin-bottom: 12px;">
                            <label for="booking_date">Selected Match Date</label>
                            <input type="date" id="booking_date" name="booking_date" required>
                        </div>

                        <!-- LIVE AVAILABILITY DISPLAY GRID -->
                        <div id="availability-section" style="margin-bottom: 22px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px;">
                                <label style="display:block; font-weight:500; color:#424242; font-size:14px; margin-bottom:0;">Determine Available Slot</label>
                                <span style="font-size: 10px; color:var(--text-muted);" id="traffic-helper">Choose date to check live slots...</span>
                            </div>

                            <div class="availability-grid" id="slots-holder">
                                <div style="grid-column: 1/-1; padding: 25px; text-align:center; border: 1px dashed var(--border-color); border-radius:10px; color:#9ca3af; font-size:12px;">
                                    📅 Please select a match date first
                                </div>
                            </div>
                            
                            <!-- Hidden input for time slot -->
                            <input type="hidden" id="time_slot_hidden" name="time_slot" value="" required>
                        </div>

                        <button type="submit" class="btn-cta" style="width: 100%; border:none; color:white;">
                            Confirm Ground Allocation
                        </button>
                    </form>
                </div>
            </div>

        </div>

    </section>

    <!-- Pricing Section -->
    <section id="pricing" style="background:#FFFFFF; border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); padding: 50px 0;">
        <div class="container">
            <div class="section-title" style="margin-top:0;">
                <h2>Analytics shift pricing metrics</h2>
                <p>Consistent rate structures based on peak sports traffic patterns.</p>
            </div>

            <div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap; margin-top:24px;">
                <div style="flex:1; min-width:280px; max-width:440px; padding:24px; border:1px solid var(--border-color); border-radius:12px; background:#FAFAFA;">
                    <span class="analytics-pill analytics-low" style="float:right;">Low Traffic Hours</span>
                    <h3 style="font-size:17px; margin-bottom:10px;">Day Shift Hours</h3>
                    <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">10:00 AM – 05:59 PM</p>
                    <div style="font-size:28px; font-weight:800; color:var(--text-color);">৳ Rate Varies <span style="font-size:14px; color:var(--text-muted); font-weight:normal;">depending on court</span></div>
                    <p style="font-size:12px; margin-top:10px; color:#4b5563;">Super cost-effective slots for youth/student friendly squads.</p>
                </div>

                <div style="flex:1; min-width:280px; max-width:440px; padding:24px; border:1px solid #ffedd5; border-radius:12px; background:#fffbf7;">
                    <span class="analytics-pill analytics-peak" style="float:right;">Peak Rush Hours</span>
                    <h3 style="font-size:17px; margin-bottom:10px;">Night Shift Hours</h3>
                    <p style="font-size:12px; color:var(--text-muted); margin-bottom:12px;">06:00 PM – 11:00 PM</p>
                    <div style="font-size:28px; font-weight:800; color:var(--accent-color);">৳ Peak Pricing <span style="font-size:14px; color:var(--text-muted); font-weight:normal;">premium floodlights included</span></div>
                    <p style="font-size:12px; margin-top:10px; color:#c2410c;">Match play under top-tier sports floodlighting rigs. Fully booked every evening!</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container footer-content">
            <h3 class="footer-title">Turf<span>Book</span></h3>
            <p>© <?= date('Y') ?> TurfBook Bangladesh Ltd. Supervised Multi-Vendor Sport Dome Registry.</p>
            <p>Hotlines: +880 1711-223344, +880 1811-987654</p>
        </div>
        <div>
            <a href="admin/login.php" style="color:rgba(255,255,255,0.4); font-size:12px;">🛡️ Authorized Staff Directory & Turf Owner Dashboard Login</a>
        </div>
    </footer>

    <!-- Client Script -->
    <script>
        // Inject database records securely as local JSON object for interactive blueprint logic
        const VENUES = <?= $venues_json ?>;
        
        let activeVenueId = 'mirpur';
        let activeCourtId = 'alpha'; // 'alpha' | 'beta' | 'gamma'

        // Scroll CTA
        const ctaButton = document.getElementById('ctaScrollButton');
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                e.preventDefault();
                const formSection = document.getElementById('platform');
                if (formSection) {
                    formSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // 1. Setup date picker min
        const dateInput = document.getElementById('booking_date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
            
            // Default select today
            dateInput.value = today;
            
            dateInput.addEventListener('change', () => {
                fetchAvailability();
            });
        }

        // Initialize display
        updateSpecsView();

        // 2. Switch Venue Complex Tab
        function switchVenue(venueId) {
            activeVenueId = venueId;
            
            // Toggle active styles
            document.querySelectorAll('.venue-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-venue-id') === venueId) {
                    btn.classList.add('active');
                }
            });

            // Update SVG map labels for active venue
            const venue = VENUES[venueId];
            
            // Update title
            document.getElementById('current-hangar-title').textContent = `${venue.name} Plan`;

            // Labels matching active venue sports pitches
            const v_turfs = venue.turfs;
            const alpha_turf = v_turfs.find(t => t.map_element_id === 'alpha');
            const beta_turf = v_turfs.find(t => t.map_element_id === 'beta');
            const gamma_turf = v_turfs.find(t => t.map_element_id === 'gamma');

            if (alpha_turf) {
                document.getElementById('label-court-alpha').textContent = alpha_turf.name.split(' ')[0] + ' ' + (alpha_turf.name.split(' ')[1] || '');
            }
            if (beta_turf) {
                document.getElementById('label-court-beta').textContent = beta_turf.name.split(' ')[0] + ' ' + (beta_turf.name.split(' ')[1] || '');
            }
            if (gamma_turf) {
                document.getElementById('label-court-gamma').textContent = gamma_turf.name.split(' ')[0] + ' ' + (gamma_turf.name.split(' ')[1] || '');
            }

            // Sync specs
            updateSpecsView();
            fetchAvailability();
        }

        // 3. Select Court inside active hangar
        function selectCourt(courtId) {
            activeCourtId = courtId;

            // Highlight in SVG map
            document.querySelectorAll('.court-interactive').forEach(g => {
                g.classList.remove('selected');
            });
            document.getElementById(`map-court-${courtId}`).classList.add('selected');

            updateSpecsView();
            fetchAvailability();
        }

        // 4. Update Sidebar Specs & hidden value
        function updateSpecsView() {
            const venue = VENUES[activeVenueId];
            const turf = venue.turfs.find(t => t.map_element_id === activeCourtId);

            if (!turf) return;

            // Set hidden field value
            document.getElementById('turf_id_input').value = turf.id;

            // UI Specs
            document.getElementById('spec-name').textContent = turf.name;
            document.getElementById('spec-desc').textContent = turf.description;
            document.getElementById('spec-dim').textContent = `${turf.dimensions} (Premium Turf)`;
            document.getElementById('spec-rate').textContent = `৳${parseInt(turf.hourly_rate).toLocaleString()}/hour Flat Fee`;
            document.getElementById('spec-owner').textContent = venue.owner;
            document.getElementById('spec-phone').textContent = `📞 ${venue.owner_contact}`;

            // Amenities
            const amenHolder = document.getElementById('spec-amenities');
            amenHolder.innerHTML = '';
            if (turf.amenities) {
                const parts = turf.amenities.split(',');
                parts.forEach(p => {
                    const tag = document.createElement('span');
                    tag.className = 'amenity-tag';
                    tag.textContent = p.trim();
                    amenHolder.appendChild(tag);
                });
            }
        }

        // 5. Fetch hourly availability from server (API endpoint)
        async function fetchAvailability() {
            const dateStr = dateInput.value;
            const turfId = document.getElementById('turf_id_input').value;
            const slotsHolder = document.getElementById('slots-holder');
            const trafficHelper = document.getElementById('traffic-helper');

            if (!dateStr || !turfId) return;

            slotsHolder.innerHTML = '<div style="grid-column: 1/-1; padding: 25px; text-align:center; color: #4B5563; font-size:12px;">⏳ Loading live timeline...</div>';
            trafficHelper.textContent = 'Contacting schedule manager...';

            try {
                const res = await fetch(`get_availability.php?booking_date=${dateStr}&turf_id=${turfId}`);
                if (!res.ok) throw new Error('API down');
                const data = await res.json();

                if (data.success) {
                    slotsHolder.innerHTML = '';
                    
                    let availableCount = 0;
                    let peakCount = 0;

                    data.slots.forEach(slot => {
                        const card = document.createElement('div');
                        card.className = 'slot-card';
                        
                        card.innerHTML = `
                            <span class="slot-card-time">${slot.label}</span>
                            <span class="traffic-indicator ${slot.traffic_class}">${slot.traffic_label}</span>
                        `;

                        if (slot.status === 'booked') {
                            card.classList.add('disabled');
                            card.innerHTML += `<span style="display:block; font-size:8px; color:#D32F2F; font-weight:bold; margin-top:4px;">🔴 BOOKED</span>`;
                        } else if (slot.status === 'permanent') {
                            card.classList.add('disabled');
                            card.innerHTML += `<span style="display:block; font-size:8px; color:#9d174d; font-weight:bold; margin-top:4px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">🔒 ${slot.locked_by.split(' ')[0]}</span>`;
                        } else {
                            availableCount++;
                            if (slot.is_peak) peakCount++;
                            
                            // Make selectable
                            card.addEventListener('click', () => {
                                document.querySelectorAll('.slot-card').forEach(c => c.classList.remove('selected'));
                                card.classList.add('selected');
                                document.getElementById('time_slot_hidden').value = slot.value;
                            });
                        }

                        slotsHolder.appendChild(card);
                    });

                    // Clear any hidden values to force selection
                    document.getElementById('time_slot_hidden').value = '';

                    // Display helper summary
                    trafficHelper.textContent = `${availableCount} slots available (${peakCount} peak rush evening options)`;
                    
                    // Update traffic badge in hangar header
                    const trafficPill = document.getElementById('traffic-pill');
                    if (peakCount > 2) {
                        trafficPill.textContent = '🔥 High Occupancy Zone';
                        trafficPill.className = 'analytics-pill analytics-peak';
                    } else {
                        trafficPill.textContent = '🟢 Moderate Sports Booking Volume';
                        trafficPill.className = 'analytics-pill analytics-low';
                    }

                } else {
                    slotsHolder.innerHTML = `<div style="grid-column: 1/-1; padding: 25px; text-align:center; color:#EF4444; font-size:12px;">⚠️ ${data.message}</div>`;
                }

            } catch (err) {
                slotsHolder.innerHTML = '<div style="grid-column: 1/-1; padding: 25px; text-align:center; color:#EF4444; font-size:12px;">⚠️ Failed to load schedule. Try reloading page.</div>';
            }
        }

        // Trigger first fetch
        fetchAvailability();

        // 6. Contact booking form submission
        const form = document.getElementById('bookingForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                // Reset errors
                const errContainer = document.getElementById('formErrors');
                const succContainer = document.getElementById('formSuccess');
                errContainer.classList.add('hidden');
                errContainer.textContent = '';

                // Client valid slot selected check
                const selectedSlot = document.getElementById('time_slot_hidden').value;
                if (!selectedSlot) {
                    errContainer.textContent = 'Please click and highlight one of the vacant hour slots above.';
                    errContainer.classList.remove('hidden');
                    errContainer.scrollIntoView({ behavior: 'smooth' });
                    return;
                }

                const nameVal = document.getElementById('name').value.trim();
                const phoneVal = document.getElementById('phone').value.trim();

                if (nameVal.length < 2) {
                    errContainer.textContent = 'Guest name should be at least 2 characters.';
                    errContainer.classList.remove('hidden');
                    return;
                }

                if (!/^01\d{9}$/.test(phoneVal)) {
                    errContainer.textContent = 'Phone connection must be exactly 11 digits starting with 01.';
                    errContainer.classList.remove('hidden');
                    return;
                }

                // Prepare submission
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.textContent = 'Processing reservation...';

                try {
                    const fd = new FormData(form);
                    // Add time slot
                    fd.append('time_slot', selectedSlot);

                    const postRes = await fetch('book.php', {
                        method: 'POST',
                        body: fd
                    });

                    if (!postRes.ok) throw new Error('Post submit failed');
                    const rData = await postRes.json();

                    if (rData.success) {
                        form.classList.add('hidden');
                        succContainer.classList.remove('hidden');
                        succContainer.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        errContainer.textContent = rData.message || (rData.error === 'slot_taken' ? 'Double Booking Protected: This time slot was recently booked by another customer.' : 'An error occurred during verification.');
                        errContainer.classList.remove('hidden');
                        errContainer.scrollIntoView({ behavior: 'smooth' });
                    }
                } catch (er) {
                    errContainer.textContent = 'Unable to establish server connection. Verify local apache DB status.';
                    errContainer.classList.remove('hidden');
                } finally {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Confirm Ground Allocation';
                }
            });
        }
    </script>
</body>
</html>
