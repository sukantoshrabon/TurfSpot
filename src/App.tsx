import React, { useState, useEffect } from "react";
import { 
  Calendar, 
  Clock, 
  Phone, 
  User, 
  Lock, 
  LogOut, 
  MapPin, 
  CheckCircle, 
  AlertCircle, 
  ShieldCheck, 
  ChevronRight,
  TrendingUp,
  Hourglass,
  CalendarCheck,
  Zap,
  HelpCircle
} from "lucide-react";

interface LongTermBooking {
  day: number; // 0 Sunday, 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday
  dayName: string;
  timeSlot: string;
  team: string;
}

interface Turf {
  id: string;
  name: string;
  type: string;
  dimensions: string;
  baseRate: number;
  description: string;
  amenities: string[];
  x: number; // relative map coordinates
  y: number; // relative map coordinates
  w: number; // relative width on map
  h: number; // relative height on map
  longTerm: LongTermBooking[];
}

interface Venue {
  id: string;
  name: string;
  owner: string;
  ownerPhone: string;
  location: string;
  rating: number;
  description: string;
  facilities: string[];
  logo: string;
  themeGradient: string;
  themeColor: string;
  themeBgLight: string;
  themeBorder: string;
  turfs: Turf[];
}

const VENUES: Venue[] = [
  {
    id: "mirpur",
    name: "Mirpur SportDome",
    owner: "Jubayer Hasan Munna",
    ownerPhone: "01712345678",
    location: "Sector 10, Mirpur, Dhaka",
    rating: 4.8,
    description: "Dhaka's premier indoor multi-court sports pavilion. FIFA-certified synthetic carpets, customized sports floodlighting, complimentary bib chest-guards, tournament series balls, and safe perimeter dome netting.",
    facilities: ["Locker Rooms", "Cafeteria & Snacks", "Shower Rooms", "Free Car Parking"],
    logo: "🏟️",
    themeGradient: "from-[#0a2f11] via-[#124d1a] to-[#144f1c]",
    themeColor: "#1B5E20",
    themeBgLight: "bg-emerald-50",
    themeBorder: "border-emerald-100",
    turfs: [
      {
        id: "mirpur_alpha",
        name: "Elite Arena A (5-a-side)",
        type: "5-a-side Futsal/Football",
        dimensions: "35m x 18m",
        baseRate: 1200,
        description: "Premium Portuguese imported monofilament grass, professional night pitch floodlights.",
        amenities: ["HD Floodlights", "Comfort Dugout", "Free Water Station"],
        x: 8,
        y: 8,
        w: 38,
        h: 52,
        longTerm: [
          { day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Bashundhara Kings Youth" }
        ]
      },
      {
        id: "mirpur_beta",
        name: "Champions Pitch B (7-a-side)",
        type: "7-a-side Large Pro Squads",
        dimensions: "50m x 30m",
        baseRate: 1800,
        description: "Spacious FIFA-standard turf design with deep shockpad buffers & high security perimeter.",
        amenities: ["FIFA-grade Turf", "High-density Nets", "Warm-up Zone", "VIP Dugout"],
        x: 52,
        y: 8,
        w: 40,
        h: 84,
        longTerm: [
          { day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "Dhaka Futsal League" }
        ]
      },
      {
        id: "mirpur_gamma",
        name: "Veloce Dome C (5-a-side)",
        type: "5-a-side Full Air Dome",
        dimensions: "32m x 16m",
        baseRate: 1100,
        description: "Fully enclosed rainproof pavilion dome. Perfect draft-controlled air ventilation technology.",
        amenities: ["Fully Covered Dome", "Anti-Friction Surface", "Perimeter Nets"],
        x: 8,
        y: 66,
        w: 38,
        h: 26,
        longTerm: [
          { day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Corporate League practice" }
        ]
      }
    ]
  },
  {
    id: "gulshan",
    name: "Gulshan Arena House",
    owner: "Jubayer Hasan Munna",
    ownerPhone: "01811987654",
    location: "Road 11, Gulshan-2, Dhaka",
    rating: 4.9,
    description: "Exclusive climate-controlled luxury facility. Featuring ultra-durable shock-absorbent synthetic carpet, VIP seating boxes, high-intensity focused night light rings, and post-match recovery juice bar.",
    facilities: ["AC Player Lounge", "Recovery Juice Bar", "Spectator Stand", "High-Speed Wi-Fi"],
    logo: "⚡",
    themeGradient: "from-[#021f24] via-[#053842] to-[#063f4a]",
    themeColor: "#055e6c",
    themeBgLight: "bg-cyan-50/70",
    themeBorder: "border-cyan-155",
    turfs: [
      {
        id: "gulshan_alpha",
        name: "Pinnacle Pitch X (5-a-side)",
        type: "5-a-side Pro Futsal",
        dimensions: "36m x 19m",
        baseRate: 1400,
        description: "Ultra-thick Spanish synthetic fiber carpet, premium border railings, perfect ball rebound surface.",
        amenities: ["LED Light Rings", "Player Dugouts", "Cold Water Dispenser"],
        x: 8,
        y: 8,
        w: 38,
        h: 52,
        longTerm: [
          { day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Abahani Futsal Academy" }
        ]
      },
      {
        id: "gulshan_beta",
        name: "Grand Turf Y (7-a-side)",
        type: "7-a-side VIP Tournament Field",
        dimensions: "52m x 32m",
        baseRate: 2000,
        description: "World-class lush hybrid turf, customized spectator seating gallery, media & broadcast ready.",
        amenities: ["Professional Hybrid Turf", "VIP Gallery Seats", "Player Locker Locks", "Electronic Scoreboard"],
        x: 52,
        y: 8,
        w: 40,
        h: 84,
        longTerm: [
          { day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "BPL Youth Practice Guild" }
        ]
      },
      {
        id: "gulshan_gamma",
        name: "Aero Dome Z (5-a-side)",
        type: "5-a-side Covered Air Dome",
        dimensions: "34m x 17m",
        baseRate: 1300,
        description: "Modern climate-regulated air-dome pitch, completely wind-resistant and sun-glare free.",
        amenities: ["Weatherproof Dome Shell", "Non-Slippery Backing", "Safety Sideline Nets"],
        x: 8,
        y: 66,
        w: 38,
        h: 26,
        longTerm: [
          { day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Standard Chartered Officers" }
        ]
      }
    ]
  },
  {
    id: "dhanmondi",
    name: "Dhanmondi Futsal Center",
    owner: "Tanvirul Islam Tanim",
    ownerPhone: "01944556677",
    location: "Road 27 (Old), Dhanmondi, Dhaka",
    rating: 4.7,
    description: "Dhanmondi's legendary sports arena. Loved by local clubs and corporate organizations, offering deep under-layer padding, double-stitched synthetic yarn, full first-aid setups, and team bib renting services.",
    facilities: ["First Aid & Medical", "Team Bib Renting", "Spectator Gallery", "Beverage Corner"],
    logo: "⚽",
    themeGradient: "from-[#071f3d] via-[#10335e] to-[#123969]",
    themeColor: "#1d4ed8",
    themeBgLight: "bg-[#eff6ff]",
    themeBorder: "border-[#bfdbfe]",
    turfs: [
      {
        id: "dhanmondi_alpha",
        name: "Strikers Field 1 (5-a-side)",
        type: "5-a-side Speed Turf",
        dimensions: "34m x 17m",
        baseRate: 1150,
        description: "High-density soft padded grass. Perfect for fast passing game layouts and casual weekly play.",
        amenities: ["Anti-Injury Padded Turf", "Standard Floodlights", "Mineral Water Barrel"],
        x: 8,
        y: 8,
        w: 38,
        h: 52,
        longTerm: [
          { day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Dhanmondi Boys FC" }
        ]
      },
      {
        id: "dhanmondi_beta",
        name: "Legends Field 2 (7-a-side)",
        type: "7-a-side Pro Squad Center",
        dimensions: "48m x 28m",
        baseRate: 1750,
        description: "Perfect deep rebound netting surrounding, heavy stadium-grade lights, and spacious team benches.",
        amenities: ["Heavy Stadium Floodlights", "Spacious Benches", "Perimeter Fence Shield"],
        x: 52,
        y: 8,
        w: 40,
        h: 84,
        longTerm: [
          { day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "Dhaka Champions Club" }
        ]
      },
      {
        id: "dhanmondi_gamma",
        name: "Vortex Inside (5-a-side)",
        type: "5-a-side Dome-Pavilion",
        dimensions: "31m x 15m",
        baseRate: 1050,
        description: "Semi-enclosed compact indoor turf. Ideal for tight, creative close-control matches and training drills.",
        amenities: ["Semi-Enclosed Netting", "High Ball Netting Roof", "Refreshment Station"],
        x: 8,
        y: 66,
        w: 38,
        h: 26,
        longTerm: [
          { day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Tech Startups League" }
        ]
      }
    ]
  }
];

const getTurfNameAndVenue = (turfId: string) => {
  let resolvedId = turfId;
  if (turfId === "alpha") resolvedId = "mirpur_alpha";
  if (turfId === "beta") resolvedId = "mirpur_beta";
  if (turfId === "gamma") resolvedId = "mirpur_gamma";

  for (const venue of VENUES) {
    const turf = venue.turfs.find(t => t.id === resolvedId);
    if (turf) {
      return { venueName: venue.name, turfName: turf.name, owner: venue.owner };
    }
  }
  return { venueName: "Mirpur SportDome", turfName: "Elite Arena A (5-a-side)", owner: "Jubayer Hasan Munna" };
};

interface Booking {
  id: number;
  name: string;
  phone: string;
  booking_date: string;
  time_slot: string;
  turf_id?: string;
  status: "Pending" | "Confirmed";
  created_at: string;
}

interface Stats {
  totalToday: number;
  pendingToday: number;
  confirmedToday: number;
}

export default function App() {
  // Navigation & authentication state
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState<boolean>(false);
  const [adminUsername, setAdminUsername] = useState<string>("");
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");

  // Customer booking state
  const [selectedVenueId, setSelectedVenueId] = useState<string>("mirpur");
  const [selectedTurfId, setSelectedTurfId] = useState<string>("mirpur_alpha");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [bookingDate, setBookingDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("");
  
  const activeVenue = VENUES.find(v => v.id === selectedVenueId) || VENUES[0];
  const activeTurfs = activeVenue.turfs;

  // Sync selectedTurfId when selectedVenueId changes
  useEffect(() => {
    if (activeTurfs && activeTurfs.length > 0) {
      const belongs = activeTurfs.some(t => t.id === selectedTurfId);
      if (!belongs) {
        setSelectedTurfId(activeTurfs[0].id);
      }
    }
  }, [selectedVenueId]);

  // UI States
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string>("");

  // Server state data
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalToday: 0,
    pendingToday: 0,
    confirmedToday: 0
  });

  const HOURLY_RATE = 1200; // BDT matching PHP config

  // Generate continuous slots dynamically (10:00 AM - 11:00 PM)
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  useEffect(() => {
    // Generate identical slots array to client javascript
    const slots: string[] = [];
    for (let h = 10; h < 23; h++) {
      const getFormat = (hour: number) => {
        const ampm = hour >= 12 ? "PM" : "AM";
        let h12 = hour % 12;
        if (h12 === 0) h12 = 12;
        // Prefix single digit hours if necessary to match DB standard
        const hh = h12 < 10 ? `0${h12}` : h12;
        return `${hh}:00 ${ampm}`;
      };
      slots.push(`${getFormat(h)} - ${getFormat(h + 1)}`);
    }
    setAvailableSlots(slots);

    // Fetch primary stats & lists on boot
    fetchStats();
    fetchBookings();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  // Scroll smooth anchor link helper
  const scrollToForm = () => {
    const el = document.getElementById("booking-anchor");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Helper to parse date day of week
  const getDayOfWeek = (dateStr: string) => {
    try {
      const parts = dateStr.split("-");
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        return new Date(year, month, day).getDay();
      }
    } catch (e) {}
    return -1;
  };

  // Checks if a slot has a long-term reservation on specified turf
  const isSlotLongTermBooked = (turfId: string, dateStr: string, slotStr: string): boolean => {
    if (!dateStr || !slotStr) return false;
    const dayOfWeek = getDayOfWeek(dateStr);
    const turf = VENUES.flatMap(v => v.turfs).find(t => t.id === turfId);
    if (!turf) return false;
    return turf.longTerm.some(lt => lt.day === dayOfWeek && lt.timeSlot === slotStr);
  };

  // Checks if a turf is booked (either relative standard booking or long-term block booking)
  const isTurfBookedAtSlot = (turfId: string, dateStr: string, slotStr: string): boolean => {
    if (!dateStr || !slotStr) return false;
    if (isSlotLongTermBooked(turfId, dateStr, slotStr)) return true;
    return bookings.some(b => b.booking_date === dateStr && b.time_slot === slotStr && (b.turf_id || "mirpur_alpha") === turfId);
  };

  // Basic Form Validations
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
      isValid = false;
    }

    const phonePattern = /^01\d{9}$/;
    if (!phonePattern.test(phone.trim())) {
      errors.phone = "Phone must be exactly 11 digits starting with 01.";
      isValid = false;
    }

    if (!bookingDate) {
      errors.booking_date = "Please select a target booking date.";
      isValid = false;
    } else {
      const today = new Date().toISOString().split("T")[0];
      if (bookingDate < today) {
        errors.booking_date = "Booking date cannot be in the past.";
        isValid = false;
      }
    }

    if (!timeSlot) {
      errors.time_slot = "Please select an hourly slot.";
      isValid = false;
    } else if (bookingDate) {
      // Check permanent/long-term slots
      if (isSlotLongTermBooked(selectedTurfId, bookingDate, timeSlot)) {
        const turf = VENUES.flatMap(v => v.turfs).find(t => t.id === selectedTurfId);
        const ltb = turf?.longTerm.find(lt => lt.timeSlot === timeSlot);
        errors.time_slot = `This slot is standardly reserved for long-term academy leagues (${ltb?.team}).`;
        isValid = false;
      }
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError("");
    
    if (!validateForm()) {
      setGeneralError("Please fix highlighted errors in the form before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          booking_date: bookingDate,
          time_slot: timeSlot,
          turf_id: selectedTurfId
        })
      });

      if (!res.ok) throw new Error("Server communication fault.");

      const data = await res.json();

      if (data.success) {
        setIsSuccess(true);
        // Refresh local views
        fetchStats();
        fetchBookings();
      } else {
        if (data.error === "slot_taken") {
          setFormErrors({ time_slot: "This slot is already booked on this Turf. Please choose another time or turf." });
          setGeneralError("The selected time slot is already reserved for this turf. Please pick another hour, or switch to a different indoor turf.");
        } else if (data.error === "permanent_reserved") {
          setFormErrors({ time_slot: data.message });
          setGeneralError(data.message);
        } else if (data.error === "validation") {
          setFormErrors({ [data.field]: data.message });
          setGeneralError(data.message);
        } else {
          setGeneralError(data.message || "Something went wrong. Please try again.");
        }
      }
    } catch (err) {
      setGeneralError("Could not connect to the booking server. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Staff simulation login
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (adminUsername === "admin" && adminPassword === "admin123") {
      setAdminLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid staff username or password. (Hint: use 'admin' / 'admin123')");
    }
  };

  // Change specific booking status
  const handleConfirmBooking = async (id: number) => {
    try {
      const res = await fetch(`/api/bookings/${id}/confirm`, {
        method: "POST"
      });
      if (res.ok) {
        fetchStats();
        fetchBookings();
      }
    } catch (err) {
      console.error("Confirmation failed:", err);
    }
  };

  // Delete/Cancel court slot record
  const handleDeleteBooking = async (id: number) => {
    if (!window.confirm("Do you really want to delete or cancel this reservation? This cannot be undone.")) return;

    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        fetchStats();
        fetchBookings();
      }
    } catch (err) {
      console.error("Deletion failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-neutral-900 flex flex-col antialiased">
      
      {/* Professional Polish Header */}
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-gray-200 shadow-sm z-40 sticky top-0">
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none" onClick={() => setIsAdminMode(false)}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#1B5E20] rounded-[6px] flex items-center justify-center shadow-sm shrink-0">
            <span className="text-white font-black text-sm sm:text-base">T</span>
          </div>
          <div>
            <span className="text-lg sm:text-xl font-black text-[#1B5E20] tracking-tight block">Turf<span className="text-[#FF6F00]">Book</span></span>
            <span className="block text-[8px] sm:text-[9px] uppercase tracking-wider text-neutral-400 font-bold -mt-1">Bangladesh</span>
          </div>
        </div>

        <nav className="flex items-center gap-2 sm:gap-6">
          {!isAdminMode ? (
            <>
              <button 
                onClick={() => scrollToForm()} 
                className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#1B5E20] transition duration-150 cursor-pointer whitespace-nowrap"
              >
                Reserve Field
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("pricing");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }} 
                className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#1B5E20] transition duration-150 cursor-pointer whitespace-nowrap"
              >
                Pricing Structures
              </button>
              <button 
                onClick={() => setIsAdminMode(true)} 
                className="flex items-center gap-1 sm:gap-2 px-2 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#1B5E20] bg-emerald-50 hover:bg-[#1B5E20] hover:text-white rounded-[6px] border border-emerald-100 transition duration-150 cursor-pointer whitespace-nowrap"
              >
                Staff Access
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => { setIsAdminMode(false); }} 
                className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-gray-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                ← Back to Customer Landing
              </button>
              {adminLoggedIn && (
                <button 
                  onClick={() => { setAdminLoggedIn(false); setAdminUsername(""); setAdminPassword(""); }} 
                  className="flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-xs text-red-600 hover:text-white hover:bg-red-600 border border-red-200 hover:border-red-600 rounded-[6px] transition duration-150 cursor-pointer font-bold whitespace-nowrap"
                >
                  <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Sign Out
                </button>
              )}
            </>
          )}
        </nav>
      </header>

      {/* Main Content routing simulated in state */}
      {!isAdminMode ? (
        // ================= PUBLIC CUSTOMER LANDING PAGE =================
        <main className="flex-grow flex flex-col lg:flex-row min-h-[calc(100vh-112px)]">
          
          {/* Left panel: Comprehensive Turf Complex Specs, Interactive Blueprint Map & Pricing */}
          <section id="pricing" className={`lg:w-3/5 relative flex flex-col justify-start px-6 sm:px-12 py-10 lg:py-16 bg-gradient-to-tr ${activeVenue.themeGradient} text-white overflow-hidden transition-all duration-300`}>
            {/* Dot pattern overlay from Professional Polish aesthetic */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
            {/* Curved background line decorators */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-[600px] border-r border-white/5 rounded-r-full pointer-events-none hidden lg:block"></div>
            
            <div className="relative z-10 space-y-8 max-w-2xl mx-auto lg:mx-0 w-full">
              {/* Location Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-emerald-200 text-[11px] font-bold tracking-wide border border-white/10 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                {activeVenue.location} (Registered Owner: {activeVenue.owner})
              </div>
              
              {/* Main Headline */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{activeVenue.logo}</span>
                  <span className="text-[10px] uppercase tracking-widest text-[#FF6F00] font-black">Verified Dhaka Indoor Arena</span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight uppercase tracking-tight">
                  {activeVenue.name}<br />
                  <span className="text-[#FF6F00]">Premium Indoor Complex</span>
                </h1>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-light mt-3 max-w-xl">
                  {activeVenue.description}
                </p>
              </div>

              {/* VENUE SELECTOR */}
              <div className="space-y-3 bg-white/5 border border-white/10 p-4 rounded-[16px] backdrop-blur-sm">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#FF6F00] flex items-center gap-1.5">
                  📍 Choose Indoor Sports Complex (Select Multiple Owners)
                </h3>
                <p className="text-[10px] text-emerald-200/85 -mt-1 block">Switch between different sports dome owners and custom physical locations in Dhaka city:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {VENUES.map((venue) => {
                    const isSelected = selectedVenueId === venue.id;
                    return (
                      <button
                        key={venue.id}
                        type="button"
                        onClick={() => {
                          setSelectedVenueId(venue.id);
                        }}
                        className={`relative p-3 rounded-[12px] border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-white/10 border-[#FF6F00] shadow-[0_0_12px_rgba(255,111,0,0.35)]"
                            : "bg-white/5 border-white/5 hover:bg-white/10"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 bg-white/5 px-2 py-0.5 rounded-md w-fit">
                            <span className="text-sm">{venue.logo}</span>
                            <span className="bg-emerald-500/20 px-1 py-0.5 rounded text-[7px] text-emerald-300 font-extrabold">⭐️ {venue.rating}</span>
                          </div>
                          <h4 className="text-[11px] font-black tracking-tight text-white block uppercase">
                            {venue.name}
                          </h4>
                          <span className="text-[8px] text-[#FF6F00] font-bold block mt-0.5 uppercase tracking-wide">
                            {venue.location.split(",")[1] || venue.location.split(",")[0]}
                          </span>
                        </div>
                        
                        <div className="border-t border-white/10 pt-1.5 mt-2.5 w-full">
                          <div className="text-[8px] text-emerald-150 leading-relaxed">
                            <span className="block text-neutral-300 font-medium">Owner: <strong className="text-white font-bold">{venue.owner.split(" ")[0]}</strong></span>
                            <span className="block text-[7px] text-neutral-400 font-mono mt-0.5">📞 {venue.ownerPhone}</span>
                          </div>
                        </div>
                        
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF6F00] ring-4 ring-[#FF6F00]/25" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* SECTION: INTERACTIVE FLOOR PLAN MAP */}
              <div className="bg-[#124216] border border-white/10 rounded-[16px] p-5 sm:p-6 shadow-xl relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-white/10 pb-3">
                  <div>
                    <h3 className="text-sm font-bold tracking-wider text-emerald-300 uppercase flex items-center gap-1.5">
                      🏟️ Indoor Complex Arena Blueprint
                    </h3>
                    <p className="text-[11px] text-emerald-100/70 mt-0.5">Click directly on any court below to select it for booking</p>
                  </div>
                  {bookingDate && timeSlot ? (
                    <span className="text-[10px] bg-emerald-900/50 text-emerald-200 px-2.5 py-1 rounded-[6px] font-bold border border-emerald-800/80 uppercase">
                      Selected Slot Status Check
                    </span>
                  ) : (
                    <span className="text-[10px] bg-[#FF6F00]/20 text-[#FF6F00] px-2.5 py-1 rounded-[6px] font-bold border border-[#FF6F00]/10 uppercase">
                      Status: Current Block Preview
                    </span>
                  )}
                </div>

                {/* SVG Live Map Layout */}
                <div className="relative aspect-[100/100] w-full max-w-[400px] mx-auto border-2 border-emerald-800 rounded-[12px] bg-emerald-950/70 shadow-inner p-3 overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full select-none" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
                    {/* Architectural Grid lines of the facility */}
                    <line x1="50" y1="2" x2="50" y2="98" stroke="#043224" strokeWidth="0.4" strokeDasharray="2" />
                    <line x1="2" y1="50" x2="98" y2="50" stroke="#043224" strokeWidth="0.4" strokeDasharray="2" />
                    
                    {/* Facility boundary walls */}
                    <rect x="2" y="2" width="96" height="96" rx="4" fill="none" stroke="#047857" strokeWidth="0.8" strokeDasharray="2" />
                    
                    {/* 1. TURF ALPHA (Left-Top 5-a-side) */}
                    {(() => {
                      const turf = activeTurfs[0] || VENUES[0].turfs[0];
                      const isBooked = isTurfBookedAtSlot(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isPermanent = isSlotLongTermBooked(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isSelected = selectedTurfId === turf.id;
                      return (
                        <g onClick={() => setSelectedTurfId(turf.id)} className="cursor-pointer">
                          {/* Grass background */}
                          <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4"
                            fill={isSelected ? "#0d5c52" : "#022c22"} 
                            stroke={isSelected ? "#FF6F00" : "#10b981"} 
                            strokeWidth={isSelected ? "2" : "1"} 
                            className="transition duration-150"
                          />
                          {/* Inner Pitch line details */}
                          <circle cx={turf.x + turf.w/2} cy={turf.y + turf.h/2} r="5" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <line x1={turf.x} y1={turf.y + turf.h/2} x2={turf.x + turf.w} y2={turf.y + turf.h/2} stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <rect x={turf.x + turf.w/2 - 6} y={turf.y} width="12" height="6" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <rect x={turf.x + turf.w/2 - 6} y={turf.y + turf.h - 6} width="12" height="6" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />

                          {/* Occupancy Color Overlay */}
                          {isBooked && (
                            <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4" fill="#b91c1c" fillOpacity="0.4" />
                          )}
                          
                          {/* Text/Meta strictly scaled relative to grid */}
                          <text x={turf.x + turf.w/2} y={turf.y + 11} textAnchor="middle" fill="#ffffff" fontSize="3.8" fontWeight="900" style={{ letterSpacing: "0.02em" }} className="uppercase">
                            {turf.name.split(" ")[0]} {turf.name.split(" ")[1] || ""}
                          </text>
                          <text x={turf.x + turf.w/2} y={turf.y + 17.5} textAnchor="middle" fill="#6ee7b7" fontSize="2.8" fontWeight="700">
                            5-a-side
                          </text>
                          
                          {/* Live Occupancy Status Text overlay */}
                          {isPermanent ? (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 28} width={turf.w - 6} height={9} rx="1.5" fill="#7f1d1d" />
                              <text x={turf.x + turf.w/2} y={turf.y + 34} textAnchor="middle" fill="#fecaca" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🔒 ACADEMY
                              </text>
                            </g>
                          ) : isBooked ? (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 28} width={turf.w - 6} height={9} rx="1.5" fill="#991b1b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 34} textAnchor="middle" fill="#fecaca" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🔴 BOOKED
                              </text>
                            </g>
                          ) : (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 28} width={turf.w - 6} height={9} rx="1.5" fill="#04503b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 34} textAnchor="middle" fill="#a7f3d0" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🟢 VACANT
                              </text>
                            </g>
                          )}

                          {/* Selected Glow Dot indicator */}
                          {isSelected && (
                            <circle cx={turf.x + turf.w - 4} cy={turf.y + 4} r="2.2" fill="#FF6F00" />
                          )}
                        </g>
                      );
                    })()}

                    {/* 2. TURF BETA (Right-Side 7-a-side) */}
                    {(() => {
                      const turf = activeTurfs[1] || VENUES[0].turfs[1];
                      const isBooked = isTurfBookedAtSlot(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isPermanent = isSlotLongTermBooked(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isSelected = selectedTurfId === turf.id;
                      return (
                        <g onClick={() => setSelectedTurfId(turf.id)} className="cursor-pointer">
                          {/* Grass background */}
                          <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4"
                            fill={isSelected ? "#0e4b47" : "#022c22"} 
                            stroke={isSelected ? "#FF6F00" : "#10b981"} 
                            strokeWidth={isSelected ? "2" : "1"} 
                            className="transition duration-150"
                          />
                          {/* Inner Pitch line details */}
                          <circle cx={turf.x + turf.w/2} cy={turf.y + turf.h/2} r="6.5" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <line x1={turf.x} y1={turf.y + turf.h/2} x2={turf.x + turf.w} y2={turf.y + turf.h/2} stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <rect x={turf.x + turf.w/2 - 8} y={turf.y} width="16" height="8" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <rect x={turf.x + turf.w/2 - 8} y={turf.y + turf.h - 8} width="16" height="8" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />

                          {/* Occupancy Color Overlay */}
                          {isBooked && (
                            <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4" fill="#b91c1c" fillOpacity="0.4" />
                          )}
                          
                          {/* Text/Meta strictly scaled relative to grid */}
                          <text x={turf.x + turf.w/2} y={turf.y + 15} textAnchor="middle" fill="#ffffff" fontSize="3.8" fontWeight="900" style={{ letterSpacing: "0.02em" }} className="uppercase">
                            {turf.name.split(" ")[0]} {turf.name.split(" ")[1] || ""}
                          </text>
                          <text x={turf.x + turf.w/2} y={turf.y + 22.5} textAnchor="middle" fill="#6ee7b7" fontSize="2.8" fontWeight="700">
                            7-a-side
                          </text>
                          
                          {/* Live Occupancy Status Text overlay */}
                          {isPermanent ? (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 44} width={turf.w - 6} height={9} rx="1.5" fill="#7f1d1d" />
                              <text x={turf.x + turf.w/2} y={turf.y + 50} textAnchor="middle" fill="#fecaca" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🔒 LEAGUE
                              </text>
                            </g>
                          ) : isBooked ? (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 44} width={turf.w - 6} height={9} rx="1.5" fill="#991b1b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 50} textAnchor="middle" fill="#fecaca" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🔴 BOOKED
                              </text>
                            </g>
                          ) : (
                            <g>
                              <rect x={turf.x + 3} y={turf.y + 44} width={turf.w - 6} height={9} rx="1.5" fill="#04503b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 50} textAnchor="middle" fill="#a7f3d0" fontSize="2.4" fontWeight="bold" style={{ letterSpacing: "0.02em" }} className="uppercase">
                                🟢 VACANT
                              </text>
                            </g>
                          )}

                          {/* Selected Glow Dot indicator */}
                          {isSelected && (
                            <circle cx={turf.x + turf.w - 4} cy={turf.y + 4} r="2.2" fill="#FF6F00" />
                          )}
                        </g>
                      );
                    })()}

                    {/* 3. TURF GAMMA (Left-Bottom Covered Dome) */}
                    {(() => {
                      const turf = activeTurfs[2] || VENUES[0].turfs[2];
                      const isBooked = isTurfBookedAtSlot(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isPermanent = isSlotLongTermBooked(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isSelected = selectedTurfId === turf.id;
                      return (
                        <g onClick={() => setSelectedTurfId(turf.id)} className="cursor-pointer">
                          {/* Grass background */}
                          <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4"
                            fill={isSelected ? "#0d5c52" : "#022c22"} 
                            stroke={isSelected ? "#FF6F00" : "#10b981"} 
                            strokeWidth={isSelected ? "2" : "1"} 
                            className="transition duration-150"
                          />
                          {/* Inner Dome markings */}
                          <line x1={turf.x} y1={turf.y + turf.h/2} x2={turf.x + turf.w} y2={turf.y + turf.h/2} stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <circle cx={turf.x + turf.w/2} cy={turf.y + turf.h/2} r="4" fill="none" stroke="#059669" strokeWidth="0.6" opacity="0.6" />
                          <path d={`M ${turf.x} ${turf.y} Q ${turf.x + turf.w/2} ${turf.y + 3} ${turf.x + turf.w} ${turf.y}`} fill="none" stroke="#059669" strokeWidth="0.4" strokeDasharray="1 1" />
                          <path d={`M ${turf.x} ${turf.y + turf.h} Q ${turf.x + turf.w/2} ${turf.y + turf.h - 3} ${turf.x + turf.w} ${turf.y + turf.h}`} fill="none" stroke="#059669" strokeWidth="0.4" strokeDasharray="1 1" />

                          {/* Occupancy Color Overlay */}
                          {isBooked && (
                            <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4" fill="#b91c1c" fillOpacity="0.4" />
                          )}
                          
                          {/* Text/Meta strictly scaled relative to grid - NO overlapping */}
                          <text x={turf.x + turf.w/2} y={turf.y + 7.5} textAnchor="middle" fill="#ffffff" fontSize="3.6" fontWeight="900" style={{ letterSpacing: "0.01em" }} className="uppercase">
                            {turf.name.split(" ")[0]} {turf.name.split(" ")[1] || ""}
                          </text>
                          <text x={turf.x + turf.w/2} y={turf.y + 13.5} textAnchor="middle" fill="#6ee7b7" fontSize="2.5" fontWeight="700">
                            5-a-side Dome
                          </text>
                          
                          {/* Live Occupancy Status Text overlay */}
                          {isPermanent ? (
                            <g>
                              <rect x={turf.x + 4} y={turf.y + 16} width={turf.w - 8} height={7} rx="1.2" fill="#7f1d1d" />
                              <text x={turf.x + turf.w/2} y={turf.y + 21.5} textAnchor="middle" fill="#fecaca" fontSize="2.2" fontWeight="bold" style={{ letterSpacing: "0.01em" }} className="uppercase">
                                🔒 CORP
                              </text>
                            </g>
                          ) : isBooked ? (
                            <g>
                              <rect x={turf.x + 4} y={turf.y + 16} width={turf.w - 8} height={7} rx="1.2" fill="#991b1b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 21.5} textAnchor="middle" fill="#fecaca" fontSize="2.2" fontWeight="bold" style={{ letterSpacing: "0.01em" }} className="uppercase">
                                🔴 BOOKED
                              </text>
                            </g>
                          ) : (
                            <g>
                              <rect x={turf.x + 4} y={turf.y + 16} width={turf.w - 8} height={7} rx="1.2" fill="#04503b" />
                              <text x={turf.x + turf.w/2} y={turf.y + 21.5} textAnchor="middle" fill="#a7f3d0" fontSize="2.2" fontWeight="bold" style={{ letterSpacing: "0.01em" }} className="uppercase">
                                🟢 VACANT
                              </text>
                            </g>
                          )}

                          {/* Selected Glow Dot indicator */}
                          {isSelected && (
                            <circle cx={turf.x + turf.w - 3} cy={turf.y + 3} r="1.8" fill="#FF6F00" />
                          )}
                        </g>
                      );
                    })()}
                  </svg>
                </div>
                
                {/* Simple Map Legend */}
                <div className="flex items-center justify-center gap-6 mt-4 text-[10px] uppercase font-bold text-emerald-100 bg-emerald-900/30 p-2.5 rounded-[8px] border border-emerald-800/80">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-emerald-700 border border-emerald-500 rounded-[2px]" /> 🟢 Vacant</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#991b1b] rounded-[2px]" /> 🔴 Fully Booked</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-[#7f1d1d] rounded-[2px]" /> 🔒 Locked League Slot</span>
                </div>
              </div>

              {/* DETAILS CARD OF THE SELECTED INDOOR TURF */}
              {(() => {
                const targetTurf = VENUES.flatMap(v => v.turfs).find(t => t.id === selectedTurfId) || activeTurfs[0] || VENUES[0].turfs[0];
                return (
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-[16px] border border-white/15 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <div className="text-[#FF6F00] text-[10px] font-extrabold uppercase tracking-widest">Active Pitch Inspection</div>
                        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                          <span>⚽</span> {targetTurf.name}
                        </h2>
                      </div>
                      <div className="bg-emerald-900 text-emerald-300 font-black px-3 py-1 text-sm rounded-[6px] border border-emerald-800 shrink-0">
                        ৳{targetTurf.baseRate.toLocaleString()}<span className="text-[9px] font-semibold text-emerald-400">/hr flat</span>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-200 font-light leading-relaxed">
                      {targetTurf.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-xs font-medium text-neutral-100">
                      <div className="bg-emerald-950/40 p-2.5 rounded-[8px] border border-emerald-900/40">
                        <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">Physical Dimensions</span>
                        <p className="font-extrabold text-white.90 mt-0.5">{targetTurf.dimensions}</p>
                      </div>
                      <div className="bg-emerald-950/40 p-2.5 rounded-[8px] border border-emerald-900/40">
                        <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">Capacity Format</span>
                        <p className="font-extrabold text-[#FF6F00] mt-0.5">{targetTurf.type}</p>
                      </div>
                    </div>

                    {/* AMENITIES BADGES */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] uppercase tracking-wider text-emerald-300 font-bold block">Provided Court Amenities</span>
                      <div className="flex flex-wrap gap-1.5">
                        {targetTurf.amenities.map(item => (
                          <span key={item} className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-[4px] text-[10px] text-emerald-150 font-bold">
                            ✦ {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* LOCK BLOCK: PERMANENT/LONG-TERM ACADEMY SCHEDULE DETAILS */}
                    <div className="bg-[#5c1c1c]/40 border-l-4 border-red-500/85 p-4 rounded-[8px] space-y-1">
                      <span className="text-[9px] uppercase tracking-widest text-red-300 font-extrabold block">⚠️ Permanent Allocated Reservations (Locked Slots)</span>
                      {targetTurf.longTerm.map((lt, i) => (
                        <p key={i} className="text-xs text-red-150 font-medium">
                          Every <span className="font-extrabold underline">{lt.dayName} at {lt.timeSlot}</span> is reserved exclusively for <strong className="text-white font-bold">{lt.team}</strong>. Individual single bookings are blocked on these recurring slots.
                        </p>
                      ))}
                    </div>

                  </div>
                );
              })()}

              <div className="pt-4 border-t border-white/15 text-[11px] text-emerald-100/40 space-y-1">
                <p>* Quality tournament training balls, premium colors bibs are always stocked and provided free.</p>
                <p>* Double check occupancy on the map layout above after choosing your slot on the form.</p>
              </div>
            </div>
          </section>

          {/* Right panel: Live Reservation Booking Form */}
          <section id="booking-anchor" className="lg:w-2/5 bg-white p-6 sm:p-12 lg:p-16 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-200/80 shadow-2xl">
            <div className="max-w-md mx-auto w-full">
              
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">
                    ⚽
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Booking Request Logged!</h3>
                  <p className="text-neutral-500 text-sm mt-3 leading-relaxed">
                    We have successfully blocked off your hour on our registry sheet. Our manager will call you shortly on <strong className="text-[#1B5E20]">{phone}</strong> for rapid mobile verification.
                  </p>
                  
                  <div className="mt-6 p-4 rounded-[10px] bg-neutral-50 border border-neutral-100 text-left text-xs space-y-2 text-neutral-600">
                    <p><strong>Indoor Pitch:</strong> <span className="font-extrabold text-[#1B5E20]">{VENUES.flatMap(v => v.turfs).find(t => t.id === selectedTurfId)?.name}</span></p>
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Date:</strong> {bookingDate}</p>
                    <p><strong>Hourly Slot:</strong> {timeSlot}</p>
                    <p><strong>Rate Status:</strong> ৳{VENUES.flatMap(v => v.turfs).find(t => t.id === selectedTurfId)?.baseRate.toLocaleString()}/hour flat fee</p>
                  </div>

                  <button 
                    onClick={() => {
                      setIsSuccess(false);
                      setName("");
                      setPhone("");
                      setBookingDate("");
                      setTimeSlot("");
                    }} 
                    className="w-full bg-[#FF6F00] hover:bg-[#e65b00] text-white font-bold py-3.5 rounded-[10px] shadow-lg transition-all active:scale-[0.98] mt-6 uppercase tracking-widest text-xs select-none cursor-pointer"
                  >
                    Select Another Slot
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-6 text-center lg:text-left">
                    <h2 className="text-2xl font-extrabold text-gray-950 tracking-tight">Reserve Your Pitch</h2>
                    <p className="text-gray-500 mt-1.5 text-xs leading-relaxed">Select date, preferred turf and hourly slot below. Free cancelation. Prepayments not required.</p>
                  </div>

                  {generalError && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-[10px] border-l-4 border-red-500 text-xs font-semibold mb-5 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{generalError}</span>
                    </div>
                  )}

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    
                    {/* STEP 1: SELECT INDOOR TURF */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">1. Preferred Turf Pitch</label>
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded uppercase">
                          📍 Located inside {activeVenue.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {activeTurfs.map(t => {
                          const isSel = selectedTurfId === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setSelectedTurfId(t.id)}
                              className={`text-left p-3 rounded-[10px] border transition duration-100 flex items-center justify-between cursor-pointer ${isSel ? 'border-[#1B5E20] bg-emerald-50/50 shadow-sm ring-1 ring-[#1B5E20]/20' : 'border-gray-200 hover:border-gray-300'}`}
                            >
                              <div>
                                <span className="font-extrabold text-xs text-neutral-900 block">{t.name}</span>
                                <span className="text-[10px] text-neutral-500 block -mt-0.5">{t.dimensions} • {t.type}</span>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="text-xs font-extrabold text-[#1B5E20] block">৳{t.baseRate}</span>
                                <span className="text-[8px] uppercase tracking-wider text-[#FF6F00] font-black">{isSel ? '👉 SELECTED' : 'CHOOSE'}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Customer Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Full Name</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                          <User className="w-4 h-4" />
                        </span>
                        <input 
                          type="text" 
                          placeholder="Your Name (e.g. Mr. Munna)"
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-sm ${formErrors.name ? 'border-red-400' : 'border-gray-200'}`}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      {formErrors.name && (
                        <p className="text-xs text-red-600 font-medium">{formErrors.name}</p>
                      )}
                    </div>

                    {/* Customer Phone (11-digit check) */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Phone Number</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input 
                          type="tel" 
                          placeholder="01XXXXXXXXX"
                          maxLength={11}
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-sm ${formErrors.phone ? 'border-red-400' : 'border-gray-200'}`}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      {formErrors.phone && (
                        <p className="text-xs text-red-600 font-medium">{formErrors.phone}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Date selection bounded */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Booking Date</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                            <Calendar className="w-4 h-4" />
                          </span>
                          <input 
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            className={`w-full pl-9 pr-2 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-xs ${formErrors.booking_date ? 'border-red-400' : 'border-gray-200'}`}
                            value={bookingDate}
                            onChange={(e) => {
                              setBookingDate(e.target.value);
                              // Reset selected time if date shifts
                              setTimeSlot("");
                            }}
                          />
                        </div>
                        {formErrors.booking_date && (
                          <p className="text-xs text-red-600 font-medium">{formErrors.booking_date}</p>
                        )}
                      </div>

                      {/* Hourly time slot selection */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Time Slot</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                            <Clock className="w-4 h-4" />
                          </span>
                          <select 
                            className={`w-full pl-9 pr-4 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-xs appearance-none ${formErrors.time_slot ? 'border-red-400' : 'border-gray-200'}`}
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                          >
                            <option value="">Hour slot</option>
                            {availableSlots.map(slot => {
                              const isLtBooked = isSlotLongTermBooked(selectedTurfId, bookingDate, slot);
                              const isRegularBook = bookings.some(b => b.booking_date === bookingDate && b.time_slot === slot && (b.turf_id || 'alpha') === selectedTurfId);
                              
                              // Determine typical rush-level text
                              // Night slots (6:00 PM onwards) are High Rush
                              const isHighRush = slot.includes("PM") && (
                                slot.startsWith("06") || slot.startsWith("07") || slot.startsWith("08") || slot.startsWith("09") || slot.startsWith("10")
                              );
                              
                              let suffix = isLtBooked ? " (🔒 Locked)" : isRegularBook ? " (🔴 Booked)" : isHighRush ? " (🔥 Peak)" : " (🟢 Low)";
                              return (
                                <option 
                                  key={slot} 
                                  value={slot} 
                                  disabled={isLtBooked || isRegularBook}
                                >
                                  {slot}{suffix}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        {formErrors.time_slot && (
                          <p className="text-xs text-red-600 font-medium">{formErrors.time_slot}</p>
                        )}
                      </div>
                    </div>

                    {/* DYNAMIC COURT STATUS CARD & HOURLY TRAFFIC GUIDE WIDGET */}
                    {bookingDate && (
                      <div className="space-y-2 pt-2">
                        {timeSlot ? (
                          (() => {
                            const isLt = isSlotLongTermBooked(selectedTurfId, bookingDate, timeSlot);
                            const isReg = bookings.some(b => b.booking_date === bookingDate && b.time_slot === timeSlot && (b.turf_id || 'alpha') === selectedTurfId);
                            const activeTurfObj = VENUES.flatMap(v => v.turfs).find(t => t.id === selectedTurfId);
                            
                            // Check typical traffic rush indicators
                            const isNightSlot = timeSlot.includes("PM") && (
                              timeSlot.startsWith("06") || timeSlot.startsWith("07") || timeSlot.startsWith("08") || timeSlot.startsWith("09") || timeSlot.startsWith("10")
                            );

                            if (isLt) {
                              return (
                                <div className="bg-red-50 text-red-800 p-3 rounded-[8px] border border-red-200 text-xs font-bold leading-relaxed">
                                  🔒 <strong>Blocked (Permanent Reservation):</strong> This slot is standardly allocated for the Academy league on {activeTurfObj?.name}.
                                </div>
                              );
                            } else if (isReg) {
                              return (
                                <div className="bg-red-50 text-red-800 p-3 rounded-[8px] border border-red-200 text-xs font-bold leading-relaxed">
                                  🔴 <strong>Fully Booked:</strong> Mr. Munna / team has already requested this slot. Tap another turf on the blueprint grid to check vacancy!
                                </div>
                              );
                            } else {
                              return (
                                <div className="bg-emerald-50 text-emerald-800 p-3.5 rounded-[8px] border border-emerald-200 text-xs space-y-1">
                                  <div className="font-extrabold flex items-center justify-between">
                                    <span>🟢 Court Vacancy Verified!</span>
                                    {isNightSlot ? (
                                      <span className="text-[9px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-black uppercase tracking-wider">🔥 Peak Rush Hour</span>
                                    ) : (
                                      <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded font-black uppercase tracking-wider">🟢 Low Traffic Hour</span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-emerald-750 font-medium">
                                    Flat rate <strong>৳{activeTurfObj?.baseRate.toLocaleString()}/hr</strong> with tournament ball and chest bibs included.
                                  </p>
                                </div>
                              );
                            }
                          })()
                        ) : (
                          <div className="bg-amber-50 text-amber-800 p-3 rounded-[8px] border border-amber-200 text-[10px] leading-relaxed font-bold uppercase tracking-wider text-center">
                            👉 Select an hour slot above to check instant map availability
                          </div>
                        )}

                        {/* Rush Level Guide Informational Tags */}
                        <div className="bg-neutral-50 px-3 py-2.5 rounded-[8px] border border-neutral-100 flex items-center justify-between text-[9px] font-extrabold uppercase text-neutral-500 tracking-wider">
                          <span>⏱️ Hourly Guide:</span>
                          <span className="text-emerald-600">Morning-5PM: Low Rush 🟢</span>
                          <span className="text-red-500">6PM-11PM: High Rush 🔥</span>
                        </div>
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-[#FF6F00] hover:bg-[#e65b00] disabled:bg-neutral-300 text-white font-bold py-4 rounded-[10px] shadow-lg transition-all active:scale-[0.98] mt-4 uppercase tracking-widest text-xs cursor-pointer select-none"
                    >
                      {isSubmitting ? "Locking hour slot..." : "Confirm Booking Request"}
                    </button>
                  </form>
                  
                  <p className="text-[10px] text-gray-400 mt-6 text-center leading-relaxed">
                    By clicking confirm, you agree to local field rules. All bookings are protected by quick phone review. Bring sports sneakers or football studs.
                  </p>
                </>
              )}

            </div>
          </section>

        </main>
      ) : (
        // ================= SIMULATED STAFF ADMIN DASHBOARD =================
        <div className="flex-grow bg-[#FAFAFA] py-10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            
            {!adminLoggedIn ? (
              // ADMIN LOGIN SCREEN
              <div className="max-w-md mx-auto my-12 bg-white rounded-[12px] border border-gray-200/80 shadow-xl p-8 sm:p-10">
                <div className="text-center mb-8">
                  <div className="w-12 h-12 bg-[#1B5E20]/10 text-[#1B5E20] rounded-[10px] flex items-center justify-center mx-auto text-xl font-bold mb-3">
                    🛡️
                  </div>
                  <h2 className="text-2xl font-extrabold text-neutral-900 tracking-tight">Staff Management Portal</h2>
                  <p className="text-neutral-500 text-sm mt-1">Please enter your verified administrator credentials</p>
                </div>

                {loginError && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-[10px] border-l-4 border-red-500 text-xs font-semibold mb-6 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Username</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-[10px] border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent text-sm transition-all"
                      placeholder="admin" 
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Password</label>
                    <input 
                      type="password" 
                      className="w-full px-4 py-3 rounded-[10px] border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent text-sm transition-all"
                      placeholder="••••••••" 
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="w-full py-3.5 mt-6 bg-[#FF6F00] hover:bg-[#e65b00] text-white font-bold rounded-[10px] shadow-md uppercase tracking-wider text-xs transition-all active:scale-[0.98] cursor-pointer">
                    Sign In to Dashboard
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-neutral-100 text-center">
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Demo Access: admin / admin123</span>
                </div>
              </div>
            ) : (
              // LOGGED-IN LIVE WORKSPACE DASHBOARD
              <div className="space-y-8">
                {/* Dashboard Submenu Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Staff Bookings Registry</h1>
                    <p className="text-neutral-500 text-sm mt-0.5">Managing the live scheduling records of TurfBook Bangladesh</p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-[#1B5E20] bg-emerald-50 border border-emerald-100 px-3.5 py-2 rounded-full uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    Live DB Pipeline Sync Verified
                  </div>
                </div>

                {/* KPI Widget Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  
                  {/* KPI 1 - Total Today */}
                  <div className="bg-white p-6 rounded-[12px] border border-gray-200/80 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Today's Bookings</span>
                      <p className="text-3xl font-black text-neutral-900 mt-1">{stats.totalToday}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-[10px] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* KPI 2 - Pending */}
                  <div className="bg-white p-6 rounded-[12px] border border-gray-200/80 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Pending Approval</span>
                      <p className="text-3xl font-black text-[#FF6F00] mt-1">{stats.pendingToday}</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-50 text-[#FF6F00] rounded-[10px] flex items-center justify-center">
                      <Hourglass className="w-5 h-5" />
                    </div>
                  </div>

                  {/* KPI 3 - Confirmed */}
                  <div className="bg-white p-6 rounded-[12px] border border-gray-200/80 shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Confirmed Fields</span>
                      <p className="text-3xl font-black text-emerald-700 mt-1">{stats.confirmedToday}</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-50 text-[#1B5E20] rounded-[10px] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                </div>

                {/* Live Database Spreadsheet Grid */}
                <div className="bg-white rounded-[12px] border border-gray-200/80 shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-200/80 flex items-center justify-between bg-neutral-50/50">
                    <div>
                      <h3 className="text-base font-bold text-neutral-900">Live Reservation Registry</h3>
                      <p className="text-neutral-500 text-xs mt-0.5">Edit or confirm bookings stored in local server file system</p>
                    </div>
                    <span className="px-3 py-1 bg-white border border-gray-200 text-neutral-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {bookings.length} reservations logged
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 font-bold uppercase text-[9px] tracking-widest">
                          <th className="px-6 py-4">Customer Name</th>
                          <th className="px-6 py-4">Phone Number</th>
                          <th className="px-6 py-4">Indoor Pitch</th>
                          <th className="px-6 py-4">Target Date</th>
                          <th className="px-6 py-4">Hourly Slot</th>
                          <th className="px-6 py-4">Approval Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="px-6 py-12 text-center text-neutral-400 font-medium">
                              No slots booked. Reserve a football slot on the landing page first.
                            </td>
                          </tr>
                        ) : (
                          bookings.map((booking) => {
                            const todayStr = new Date().toISOString().split("T")[0];
                            const isToday = booking.booking_date === todayStr;

                            return (
                              <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50/30 transition duration-100">
                                <td className="px-6 py-4 font-bold text-neutral-900">{booking.name}</td>
                                <td className="px-6 py-4">
                                  <code className="bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded text-xs tracking-wide">{booking.phone}</code>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="font-extrabold text-[#1B5E20] text-xs">
                                    {VENUES.flatMap(v => v.turfs).find(t => t.id === booking.turf_id)?.name || "Elite Arena A (5-a-side)"}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`font-medium ${isToday ? 'text-[#1B5E20] font-bold' : 'text-neutral-600'}`}>
                                    {booking.booking_date} {isToday && <span className="text-[10px] uppercase font-black bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-[4px] ml-1.5 border border-emerald-100">Today</span>}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-neutral-700 font-medium">{booking.time_slot}</td>
                                <td className="px-6 py-4">
                                  {booking.status === "Pending" ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF6F00] bg-amber-50 border border-amber-200 rounded-full">
                                      Pending
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1B5E20] bg-emerald-50 border border-emerald-200 rounded-full">
                                      Confirmed
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <div className="flex items-center justify-end gap-2 text-xs">
                                    {booking.status === "Pending" && (
                                      <button 
                                        onClick={() => handleConfirmBooking(booking.id)}
                                        className="px-3 py-1.5 bg-[#1B5E20] text-white hover:bg-[#124216] rounded-[6px] transition duration-150 cursor-pointer font-bold inline-flex items-center gap-1"
                                      >
                                        Confirm
                                      </button>
                                    )}
                                    <button 
                                      onClick={() => handleDeleteBooking(booking.id)}
                                      className="px-3 py-1.5 text-red-600 hover:text-white hover:bg-red-600 border border-red-200 rounded-[6px] transition duration-150 cursor-pointer font-semibold"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* Professional Polish Persistent Footer */}
      <footer className="h-14 px-8 flex flex-col sm:flex-row items-center justify-between bg-white border-t border-gray-200 text-[11px] text-gray-400 font-medium py-3 sm:py-0 shrink-0 mt-auto select-none">
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()} TurfBook Bangladesh</span>
          <span className="hidden sm:inline text-gray-200">|</span>
          <span className="hidden sm:inline text-neutral-400 font-normal">Support Hotline: +880 1711-223344</span>
        </div>
        <div className="flex gap-4 mt-2 sm:mt-0 uppercase tracking-widest text-[9px] font-bold">
          <a href="#" className="hover:text-[#1B5E20] transition-colors" onClick={(e) => { e.preventDefault(); setIsAdminMode(false); }}>Customer screen</a>
          <span className="text-gray-200">|</span>
          <a href="#" className="hover:text-[#1B5E20] transition-colors" onClick={(e) => { e.preventDefault(); setIsAdminMode(true); }}>Admin Panel</a>
        </div>
      </footer>

    </div>
  );
}

