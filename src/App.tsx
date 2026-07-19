import React, { useState, useEffect, useRef } from "react";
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
  HelpCircle,
  CreditCard,
} from "lucide-react";

interface LongTermBooking {
  day: number;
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
  x: number;
  y: number;
  w: number;
  h: number;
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
  photoUrl: string;
  turfs: Turf[];
}

const VENUES: Venue[] = [
  {
    id: "goal_station",
    name: "Goal Station",
    owner: "Sukanto Shrabon",
    ownerPhone: "01735510685",
    location: "Mirapara, Tilagor, Sylhet",
    rating: 4.9,
    description:
      "Sylhet's premier indoor multi-court sports pavilion. FIFA-certified synthetic carpets, customized sports floodlighting, complimentary bib chest-guards, tournament series balls, and safe perimeter dome netting.",
    facilities: ["Locker Rooms", "Cafeteria & Snacks", "Shower Rooms", "Free Car Parking"],
    logo: "🏟️",
    themeGradient: "from-[#0a2f11] via-[#124d1a] to-[#144f1c]",
    themeColor: "#1B5E20",
    themeBgLight: "bg-emerald-50",
    themeBorder: "border-emerald-100",
    photoUrl: "/assets/goal_station.jpg",
    turfs: [
      {
        id: "goal_station_alpha",
        name: "Elite Arena A (5-a-side)",
        type: "5-a-side Futsal/Football",
        dimensions: "35m x 18m",
        baseRate: 1200,
        description: "Premium Portuguese imported monofilament grass, professional night pitch floodlights.",
        amenities: ["HD Floodlights", "Comfort Dugout", "Free Water Station"],
        x: 8, y: 8, w: 38, h: 52,
        longTerm: [{ day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Bashundhara Kings Youth" }],
      },
      {
        id: "goal_station_beta",
        name: "Champions Pitch B (7-a-side)",
        type: "7-a-side Large Pro Squads",
        dimensions: "50m x 30m",
        baseRate: 1800,
        description: "Spacious FIFA-standard turf design with deep shockpad buffers & high security perimeter.",
        amenities: ["FIFA-grade Turf", "High-density Nets", "Warm-up Zone", "VIP Dugout"],
        x: 52, y: 8, w: 40, h: 84,
        longTerm: [{ day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "Dhaka Futsal League" }],
      },
      {
        id: "goal_station_gamma",
        name: "Veloce Dome C (5-a-side)",
        type: "5-a-side Full Air Dome",
        dimensions: "32m x 16m",
        baseRate: 1100,
        description: "Fully enclosed rainproof pavilion dome. Perfect draft-controlled air ventilation technology.",
        amenities: ["Fully Covered Dome", "Anti-Friction Surface", "Perimeter Nets"],
        x: 8, y: 66, w: 38, h: 26,
        longTerm: [{ day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Corporate League practice" }],
      },
    ],
  },
  {
    id: "sports_world",
    name: "Sports World",
    owner: "Ratul Chakraborty",
    ownerPhone: "01644902890",
    location: "Kushighat, Sylhet",
    rating: 4.8,
    description:
      "Exclusive climate-controlled luxury facility in Kushighat. Featuring ultra-durable shock-absorbent synthetic carpet, VIP seating boxes, high-intensity focused night light rings, and post-match recovery juice bar.",
    facilities: ["AC Player Lounge", "Recovery Juice Bar", "Spectator Stand", "High-Speed Wi-Fi"],
    logo: "⚡",
    themeGradient: "from-[#021f24] via-[#053842] to-[#063f4a]",
    themeColor: "#055e6c",
    themeBgLight: "bg-cyan-50/70",
    themeBorder: "border-cyan-200",
    photoUrl: "/assets/sports_world.jpg",
    turfs: [
      {
        id: "sports_world_alpha",
        name: "Pinnacle Pitch X (5-a-side)",
        type: "5-a-side Pro Futsal",
        dimensions: "36m x 19m",
        baseRate: 1400,
        description: "Ultra-thick Spanish synthetic fiber carpet, premium border railings, perfect ball rebound surface.",
        amenities: ["LED Light Rings", "Player Dugouts", "Cold Water Dispenser"],
        x: 8, y: 8, w: 38, h: 52,
        longTerm: [{ day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Abahani Futsal Academy" }],
      },
      {
        id: "sports_world_beta",
        name: "Grand Turf Y (7-a-side)",
        type: "7-a-side VIP Tournament Field",
        dimensions: "52m x 32m",
        baseRate: 2000,
        description: "World-class lush hybrid turf, customized spectator seating gallery, media & broadcast ready.",
        amenities: ["Professional Hybrid Turf", "VIP Gallery Seats", "Player Locker Locks", "Electronic Scoreboard"],
        x: 52, y: 8, w: 40, h: 84,
        longTerm: [{ day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "BPL Youth Practice Guild" }],
      },
      {
        id: "sports_world_gamma",
        name: "Aero Dome Z (5-a-side)",
        type: "5-a-side Covered Air Dome",
        dimensions: "34m x 17m",
        baseRate: 1300,
        description: "Modern climate-regulated air-dome pitch, completely wind-resistant and sun-glare free.",
        amenities: ["Weatherproof Dome Shell", "Non-Slippery Backing", "Safety Sideline Nets"],
        x: 8, y: 66, w: 38, h: 26,
        longTerm: [{ day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Standard Chartered Officers" }],
      },
    ],
  },
  {
    id: "indoor_park",
    name: "Indoor Park",
    owner: "Tanvir Tanim",
    ownerPhone: "01944556677",
    location: "Sayedpur, Mejortila, Sylhet",
    rating: 4.7,
    description:
      "Mejortila's legendary sports arena. Loved by local clubs and corporate organizations, offering deep under-layer padding, double-stitched synthetic yarn, full first-aid setups, and team bib renting services.",
    facilities: ["First Aid & Medical", "Team Bib Renting", "Spectator Gallery", "Beverage Corner"],
    logo: "⚽",
    themeGradient: "from-[#071f3d] via-[#10335e] to-[#123969]",
    themeColor: "#1d4ed8",
    themeBgLight: "bg-[#eff6ff]",
    themeBorder: "border-[#bfdbfe]",
    photoUrl: "/assets/indoor_park.jpg",
    turfs: [
      {
        id: "indoor_park_alpha",
        name: "Strikers Field 1 (5-a-side)",
        type: "5-a-side Speed Turf",
        dimensions: "34m x 17m",
        baseRate: 1150,
        description: "High-density soft padded grass. Perfect for fast passing game layouts and casual weekly play.",
        amenities: ["Anti-Injury Padded Turf", "Standard Floodlights", "Mineral Water Barrel"],
        x: 8, y: 8, w: 38, h: 52,
        longTerm: [{ day: 5, dayName: "Friday", timeSlot: "07:00 PM - 08:00 PM", team: "Dhanmondi Boys FC" }],
      },
      {
        id: "indoor_park_beta",
        name: "Legends Field 2 (7-a-side)",
        type: "7-a-side Pro Squad Center",
        dimensions: "48m x 28m",
        baseRate: 1750,
        description: "Perfect deep rebound netting surrounding, heavy stadium-grade lights, and spacious team benches.",
        amenities: ["Heavy Stadium Floodlights", "Spacious Benches", "Perimeter Fence Shield"],
        x: 52, y: 8, w: 40, h: 84,
        longTerm: [{ day: 4, dayName: "Thursday", timeSlot: "08:00 PM - 09:00 PM", team: "Dhaka Champions Club" }],
      },
      {
        id: "indoor_park_gamma",
        name: "Vortex Inside (5-a-side)",
        type: "5-a-side Dome-Pavilion",
        dimensions: "31m x 15m",
        baseRate: 1050,
        description: "Semi-enclosed compact indoor turf. Ideal for tight, creative close-control matches and training drills.",
        amenities: ["Semi-Enclosed Netting", "High Ball Netting Roof", "Refreshment Station"],
        x: 8, y: 66, w: 38, h: 26,
        longTerm: [{ day: 0, dayName: "Sunday", timeSlot: "06:00 PM - 07:00 PM", team: "Tech Startups League" }],
      },
    ],
  },
];

const getTurfNameAndVenue = (turfId: string) => {
  for (const venue of VENUES) {
    const turf = venue.turfs.find((t) => t.id === turfId);
    if (turf) return { venueName: venue.name, turfName: turf.name, owner: venue.owner };
  }
  return { venueName: "Goal Station", turfName: "Elite Arena A (5-a-side)", owner: "Sukanto Shrabon" };
};

interface Booking {
  id: number;
  name: string;
  phone: string;
  booking_date: string;
  time_slot: string;
  turf_id: string;
  status: "Pending" | "Confirmed";
  created_at: string;
  customer_username?: string;
  payment_amount?: number;
  payment_method?: string;
  payment_txid?: string;
  payment_status?: "Paid" | "Unpaid";
}

interface Stats {
  totalToday: number;
  pendingToday: number;
  confirmedToday: number;
}

interface LoggedInUser {
  username: string;
  role: "admin" | "owner" | "customer";
  name: string;
  phone?: string;
  owned_venue_id?: string;
}

export default function App() {
  // ─── Navigation / Auth State ───────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<"landing" | "customer_panel" | "owner_panel" | "admin_panel">("landing");
  const [currentUser, setCurrentUser] = useState<LoggedInUser | null>(null);

  // Auth modal
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authUsername, setAuthUsername] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authError, setAuthError] = useState("");

  // ─── Customer Booking State ────────────────────────────────────────────────
  const [selectedVenueId, setSelectedVenueId] = useState("goal_station");
  const [selectedTurfId, setSelectedTurfId] = useState("goal_station_alpha");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  const activeVenue = VENUES.find((v) => v.id === selectedVenueId) || VENUES[0];
  const activeTurfs = activeVenue.turfs;

  useEffect(() => {
    const belongs = activeTurfs.some((t) => t.id === selectedTurfId);
    if (!belongs) setSelectedTurfId(activeTurfs[0].id);
  }, [selectedVenueId]);

  // ─── Payment Modal ─────────────────────────────────────────────────────────
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [payMethod, setPayMethod] = useState<"bKash" | "Nagad" | "Rocket" | "Card">("bKash");
  const [payNumber, setPayNumber] = useState("");
  const [payTxid, setPayTxid] = useState("");
  const [advanceAmount, setAdvanceAmount] = useState(500);

  // ─── UI States ─────────────────────────────────────────────────────────────
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState("");

  // ─── Server Data ───────────────────────────────────────────────────────────
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState<Stats>({ totalToday: 0, pendingToday: 0, confirmedToday: 0 });

  // ─── Slots ─────────────────────────────────────────────────────────────────
  const availableSlots: string[] = [];
  for (let h = 10; h < 23; h++) {
    const fmt = (hour: number) => {
      const ampm = hour >= 12 ? "PM" : "AM";
      let h12 = hour % 12;
      if (h12 === 0) h12 = 12;
      return `${h12 < 10 ? "0" : ""}${h12}:00 ${ampm}`;
    };
    availableSlots.push(`${fmt(h)} - ${fmt(h + 1)}`);
  }

  // ─── Leaflet ───────────────────────────────────────────────────────────────
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapInstance = useRef<any>(null);

  useEffect(() => {
    if (activeTab !== "landing") return;
    const timer = setTimeout(() => {
      if (!mapContainerRef.current) return;
      const loadLeaflet = () => {
        if ((window as any).L) { initMap(); return; }
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(link);
        const script = document.createElement("script");
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.onload = initMap;
        document.head.appendChild(script);
      };
      const initMap = () => {
        if (leafletMapInstance.current) { leafletMapInstance.current.remove(); }
        if (!mapContainerRef.current) return;
        const L = (window as any).L;
        const map = L.map(mapContainerRef.current).setView([24.8949, 91.8687], 13);
        leafletMapInstance.current = map;
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
        }).addTo(map);
        const pins = [
          { name: "Goal Station", coords: [24.9015, 91.9025], desc: "Mirapara, Tilagor, Sylhet" },
          { name: "Sports World", coords: [24.8778, 91.8955], desc: "Kushighat, Sylhet" },
          { name: "Indoor Park", coords: [24.8985, 91.908], desc: "Sayedpur, Mejortila, Sylhet" },
        ];
        pins.forEach((pin) =>
          L.marker(pin.coords).addTo(map).bindPopup(`<b>${pin.name}</b><br>${pin.desc}`)
        );
      };
      loadLeaflet();
    }, 200);
    return () => {
      clearTimeout(timer);
      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove();
        leafletMapInstance.current = null;
      }
    };
  }, [activeTab]);

  // ─── Fetch Helpers ─────────────────────────────────────────────────────────
  const fetchStats = async () => {
    try { const r = await fetch("/api/stats"); setStats(await r.json()); } catch {}
  };
  const fetchBookings = async () => {
    try { const r = await fetch("/api/bookings"); setBookings(await r.json()); } catch {}
  };
  useEffect(() => { fetchStats(); fetchBookings(); }, []);

  // ─── Occupancy Helpers ─────────────────────────────────────────────────────
  const isTurfBooked = (turfId: string, date: string, slot: string) =>
    bookings.some((b) => b.turf_id === turfId && b.booking_date === date && b.time_slot === slot);

  const isSlotPermanent = (turfId: string, date: string, slot: string) => {
    if (!date) return false;
    const parts = date.split("-");
    if (parts.length !== 3) return false;
    const dow = new Date(+parts[0], +parts[1] - 1, +parts[2]).getDay();
    const venue = VENUES.find((v) => v.turfs.some((t) => t.id === turfId));
    const turf = venue?.turfs.find((t) => t.id === turfId);
    return turf?.longTerm.some((lt) => lt.day === dow && lt.timeSlot === slot) ?? false;
  };

  // ─── Auth ──────────────────────────────────────────────────────────────────
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const endpoint = authMode === "login" ? "/api/login" : "/api/register";
    const payload =
      authMode === "login"
        ? { username: authUsername, password: authPassword }
        : { username: authUsername, password: authPassword, name: authName, phone: authPhone };
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setCurrentUser(data.user);
        setShowAuthModal(false);
        if (data.user.role === "customer") {
          setName(data.user.name || "");
          setPhone(data.user.phone || "");
        }
        if (data.user.role === "admin") setActiveTab("admin_panel");
        else if (data.user.role === "owner") setActiveTab("owner_panel");
        else setActiveTab("landing");
      } else {
        setAuthError(data.message || "Authentication failed.");
      }
    } catch {
      setAuthError("Server error. Please try again.");
    }
  };

  // ─── Initiate Booking (validates, then shows payment modal) ───────────────
  const handleInitiateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setGeneralError("");
    if (!currentUser) {
      setAuthMode("login");
      setAuthError("Please log in or register to book a turf.");
      setShowAuthModal(true);
      return;
    }
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) errs.name = "Name must be at least 2 characters.";
    if (!phone.trim() || !/^01\d{9}$/.test(phone.trim())) errs.phone = "Phone must be 11 digits starting with 01.";
    if (!bookingDate) errs.booking_date = "Please select a date.";
    if (!timeSlot) errs.time_slot = "Please select a time slot.";
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    if (isSlotPermanent(selectedTurfId, bookingDate, timeSlot)) {
      setFormErrors({ time_slot: "This slot is permanently reserved for an academy." });
      return;
    }
    if (isTurfBooked(selectedTurfId, bookingDate, timeSlot)) {
      setFormErrors({ time_slot: "This slot is already booked. Choose another time or turf." });
      return;
    }
    const turf = VENUES.flatMap((v) => v.turfs).find((t) => t.id === selectedTurfId);
    if (turf) setAdvanceAmount(Math.round(turf.baseRate * 0.5));
    setShowPaymentModal(true);
  };

  // ─── Finalize Booking (after payment) ─────────────────────────────────────
  const handleFinalizeBooking = async () => {
    if (!payNumber.trim()) { alert("Please enter your payment account number."); return; }
    if (!payTxid.trim()) { alert("Please enter the Transaction ID."); return; }
    setIsSubmitting(true);
    setShowPaymentModal(false);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, booking_date: bookingDate, time_slot: timeSlot,
          turf_id: selectedTurfId, customer_username: currentUser?.username,
          payment_amount: advanceAmount, payment_method: payMethod, payment_txid: payTxid,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        fetchStats();
        fetchBookings();
      } else if (data.error === "slot_taken") {
        setFormErrors({ time_slot: "This slot was just taken. Please select another slot." });
        setGeneralError("This time slot is already booked for this turf.");
      } else if (data.error === "permanent_reserved") {
        setFormErrors({ time_slot: data.message });
        setGeneralError(data.message);
      } else if (data.error === "validation") {
        setFormErrors({ [data.field]: data.message });
        setGeneralError(data.message);
      } else {
        setGeneralError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setGeneralError("Connection error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmBooking = async (id: number) => {
    try {
      const res = await fetch(`/api/bookings/${id}/confirm`, { method: "POST" });
      if (res.ok) { fetchStats(); fetchBookings(); }
    } catch {}
  };

  const handleDeleteBooking = async (id: number) => {
    if (!window.confirm("Cancel this booking? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      if (res.ok) { fetchStats(); fetchBookings(); }
    } catch {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab("landing");
    setName(""); setPhone("");
  };

  const scrollToBooking = () => {
    setActiveTab("landing");
    setTimeout(() => {
      const el = document.getElementById("booking-anchor");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const yOffset = el.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: yOffset, behavior: "smooth" });
      }
    }, 150);
  };
  const scrollToMap = () => {
    setActiveTab("landing");
    setTimeout(() => {
      const el = document.getElementById("map-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        const yOffset = el.getBoundingClientRect().top + window.pageYOffset - window.innerHeight / 2 + el.clientHeight / 2;
        window.scrollTo({ top: yOffset, behavior: "smooth" });
      }
    }, 150);
  };
  const scrollToPricing = () => {
    setActiveTab("landing");
    setTimeout(() => {
      const el = document.getElementById("pricing");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        const yOffset = el.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: yOffset, behavior: "smooth" });
      }
    }, 150);
  };

  // ─── Selected turf details ─────────────────────────────────────────────────
  const targetTurf =
    VENUES.flatMap((v) => v.turfs).find((t) => t.id === selectedTurfId) || activeTurfs[0] || VENUES[0].turfs[0];

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-neutral-900 flex flex-col antialiased">

      {/* ─── HEADER ─── */}
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-gray-200 shadow-sm z-40 sticky top-0">
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none" onClick={() => setActiveTab("landing")}>
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#1B5E20] rounded-[6px] flex items-center justify-center shadow-sm shrink-0">
            <span className="text-white font-black text-sm sm:text-base">T</span>
          </div>
          <div>
            <span className="text-lg sm:text-xl font-black text-[#1B5E20] tracking-tight block">
              Turf<span className="text-[#FF6F00]">Spot</span>
            </span>
            <span className="block text-[8px] sm:text-[9px] uppercase tracking-wider text-neutral-400 font-bold -mt-1">Sylhet Hub</span>
          </div>
        </div>

        <nav className="flex items-center gap-2 sm:gap-5">
          {/* Public nav buttons – always visible */}
          <button
            onClick={scrollToBooking}
            className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#1B5E20] transition duration-150 cursor-pointer whitespace-nowrap"
          >Reserve Field</button>
          <button
            onClick={scrollToMap}
            className="hidden sm:block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#1B5E20] transition duration-150 cursor-pointer whitespace-nowrap"
          >Map Pins</button>

          {/* Role-based panel buttons */}
          {currentUser && (
            <>
              <span className="h-4 w-px bg-gray-200 hidden sm:block" />
              {currentUser.role === "customer" && (
                <button
                  onClick={() => setActiveTab("customer_panel")}
                  className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${activeTab === "customer_panel" ? "text-[#1B5E20] underline underline-offset-4" : "text-gray-500 hover:text-[#1B5E20]"}`}
                >My Bookings</button>
              )}
              {currentUser.role === "owner" && (
                <button
                  onClick={() => setActiveTab("owner_panel")}
                  className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${activeTab === "owner_panel" ? "text-[#1B5E20] underline underline-offset-4" : "text-gray-500 hover:text-[#1B5E20]"}`}
                >Owner Panel</button>
              )}
              {currentUser.role === "admin" && (
                <button
                  onClick={() => setActiveTab("admin_panel")}
                  className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap ${activeTab === "admin_panel" ? "text-[#1B5E20] underline underline-offset-4" : "text-gray-500 hover:text-[#1B5E20]"}`}
                >Admin</button>
              )}
            </>
          )}

          {/* Auth / User block */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:block text-[10px] bg-emerald-50 text-emerald-800 font-extrabold px-2.5 py-1 rounded-[6px] border border-emerald-100 whitespace-nowrap">
                👤 {currentUser.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-xs text-red-600 hover:text-white hover:bg-red-600 border border-red-200 hover:border-red-600 rounded-[6px] transition duration-150 cursor-pointer font-bold whitespace-nowrap"
              >
                <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setAuthMode("login"); setShowAuthModal(true); }}
              className="flex items-center gap-1 sm:gap-2 px-2 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#1B5E20] bg-emerald-50 hover:bg-[#1B5E20] hover:text-white rounded-[6px] border border-emerald-100 transition duration-150 cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Sign In / Join
            </button>
          )}
        </nav>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════
          MAIN LANDING PAGE
      ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "landing" && (
        <main className="flex-grow flex flex-col lg:flex-row min-h-[calc(100vh-64px)]">

          {/* ── LEFT PANEL ─────────────────────────────────────────────────── */}
          <section
            id="pricing"
            className={`lg:w-3/5 relative flex flex-col justify-start px-6 sm:px-12 py-10 lg:py-16 bg-gradient-to-tr ${activeVenue.themeGradient} text-white overflow-hidden transition-all duration-300`}
          >
            {/* dot grid */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
            />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-[600px] border-r border-white/5 rounded-r-full pointer-events-none hidden lg:block" />

            <div className="relative z-10 space-y-8 max-w-2xl mx-auto lg:mx-0 w-full">

              {/* Location badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-emerald-200 text-[11px] font-bold tracking-wide border border-white/10 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {activeVenue.location} &nbsp;|&nbsp; Manager: {activeVenue.owner}
              </div>

              {/* Headline */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{activeVenue.logo}</span>
                  <span className="text-[10px] uppercase tracking-widest text-[#FF6F00] font-black">Verified Sylhet Indoor Arena</span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight uppercase tracking-tight">
                  {activeVenue.name}<br />
                  <span className="text-[#FF6F00]">Premium Indoor Complex</span>
                </h1>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed font-light mt-3 max-w-xl">
                  {activeVenue.description}
                </p>
              </div>

              {/* Venue selector */}
              <div className="space-y-3 bg-white/5 border border-white/10 p-4 rounded-[16px] backdrop-blur-sm">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#FF6F00] flex items-center gap-1.5">
                  📍 Choose Indoor Sports Complex (Select Multiple Owners)
                </h3>
                <p className="text-[10px] text-emerald-200/85 -mt-1 block">
                  Switch between different sports dome owners and custom physical locations in Sylhet city:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {VENUES.map((venue) => {
                    const isSelected = selectedVenueId === venue.id;
                    return (
                      <button
                        key={venue.id}
                        type="button"
                        onClick={() => setSelectedVenueId(venue.id)}
                        className={`relative p-3 rounded-[12px] border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-white/10 border-[#FF6F00] shadow-[0_0_12px_rgba(255,111,0,0.35)]"
                            : "bg-white/5 border-white/5 hover:bg-white/10"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-1.5 mb-1 bg-white/5 px-2 py-0.5 rounded-md w-fit">
                            <span className="text-sm">{venue.logo}</span>
                            <span className="bg-emerald-500/20 px-1 py-0.5 rounded text-[7px] text-emerald-300 font-extrabold">
                              ⭐ {venue.rating}
                            </span>
                          </div>
                          <h4 className="text-[11px] font-black tracking-tight text-white block uppercase">{venue.name}</h4>
                          <span className="text-[8px] text-[#FF6F00] font-bold block mt-0.5 uppercase tracking-wide">
                            {venue.location.split(",")[1]?.trim() || venue.location.split(",")[0]}
                          </span>
                        </div>
                        <div className="border-t border-white/10 pt-1.5 mt-2.5 w-full">
                          <span className="block text-[8px] text-neutral-300 font-medium">
                            Owner: <strong className="text-white font-bold">{venue.owner.split(" ")[0]}</strong>
                          </span>
                          <span className="block text-[7px] text-neutral-400 font-mono mt-0.5">📞 {venue.ownerPhone}</span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF6F00] ring-4 ring-[#FF6F00]/25" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive blueprint map */}
              <div className="bg-[#124216] border border-white/10 rounded-[16px] p-5 sm:p-6 shadow-xl relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-white/10 pb-3">
                  <div>
                    <h3 className="text-sm font-bold tracking-wider text-emerald-300 uppercase flex items-center gap-1.5">
                      🏟️ Indoor Complex Arena Blueprint
                    </h3>
                    <p className="text-[11px] text-emerald-100/70 mt-0.5">
                      Click directly on any court below to select it for booking
                    </p>
                  </div>
                  {bookingDate && timeSlot ? (
                    <span className="text-[10px] bg-emerald-900/50 text-emerald-200 px-2.5 py-1 rounded-[6px] font-bold border border-emerald-800/80 uppercase">
                      Slot Status: Live Check
                    </span>
                  ) : (
                    <span className="text-[10px] bg-[#FF6F00]/20 text-[#FF6F00] px-2.5 py-1 rounded-[6px] font-bold border border-[#FF6F00]/10 uppercase">
                      Status: Current Block Preview
                    </span>
                  )}
                </div>

                {/* SVG map */}
                <div className="relative aspect-square w-full max-w-[400px] mx-auto border-2 border-emerald-800 rounded-[12px] bg-emerald-950/70 shadow-inner p-3 overflow-hidden">
                  <svg viewBox="0 0 100 100" className="w-full h-full select-none">
                    <line x1="50" y1="2" x2="50" y2="98" stroke="#043224" strokeWidth="0.4" strokeDasharray="2" />
                    <line x1="2" y1="50" x2="98" y2="50" stroke="#043224" strokeWidth="0.4" strokeDasharray="2" />
                    <rect x="2" y="2" width="96" height="96" rx="4" fill="none" stroke="#047857" strokeWidth="0.8" strokeDasharray="2" />

                    {activeTurfs.map((turf) => {
                      const isBooked = isTurfBooked(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isPermanent = isSlotPermanent(turf.id, bookingDate || new Date().toISOString().split("T")[0], timeSlot || "07:00 PM - 08:00 PM");
                      const isSelected = selectedTurfId === turf.id;
                      const bgColor = isPermanent ? "#7f1d1d" : isBooked ? "#92400e" : isSelected ? "#166534" : "#065f46";
                      const strokeColor = isSelected ? "#FF6F00" : "#047857";
                      const label = isPermanent ? "PERM LOCK" : isBooked ? "OCCUPIED" : "AVAILABLE";
                      const labelColor = isPermanent ? "#fca5a5" : isBooked ? "#fcd34d" : "#6ee7b7";
                      return (
                        <g key={turf.id} onClick={() => setSelectedTurfId(turf.id)} className="cursor-pointer">
                          <rect x={turf.x} y={turf.y} width={turf.w} height={turf.h} rx="4"
                            fill={bgColor} stroke={strokeColor} strokeWidth={isSelected ? 1.5 : 1}
                            style={{ filter: isSelected ? "drop-shadow(0 0 4px rgba(255,111,0,0.8))" : "none" }}
                          />
                          {/* Grass lines */}
                          {Array.from({ length: 4 }).map((_, i) => (
                            <line key={i}
                              x1={turf.x + 2} y1={turf.y + 3 + i * (turf.h - 6) / 4}
                              x2={turf.x + turf.w - 2} y2={turf.y + 3 + i * (turf.h - 6) / 4}
                              stroke="rgba(255,255,255,0.06)" strokeWidth="0.5"
                            />
                          ))}
                          <text x={turf.x + turf.w / 2} y={turf.y + turf.h / 2 - 2}
                            fill="white" fontSize="3.5" fontWeight="bold" textAnchor="middle" dominantBaseline="middle"
                          >
                            {turf.name.split(" ")[0]}
                          </text>
                          <text x={turf.x + turf.w / 2} y={turf.y + turf.h / 2 + 4}
                            fill={labelColor} fontSize="2.2" textAnchor="middle" dominantBaseline="middle"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-3 mt-4 pt-3 border-t border-white/10">
                  {[
                    { color: "bg-[#065f46]", label: "Available" },
                    { color: "bg-[#166534] ring-2 ring-[#FF6F00]", label: "Selected" },
                    { color: "bg-[#92400e]", label: "Booked" },
                    { color: "bg-[#7f1d1d]", label: "Permanently Reserved" },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <span className={`w-3 h-3 rounded-sm ${l.color} inline-block`} />
                      <span className="text-[9px] text-emerald-200/80">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Turf inspection card */}
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-[16px] border border-white/15 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div>
                    <div className="text-[#FF6F00] text-[10px] font-extrabold uppercase tracking-widest">Active Pitch Inspection</div>
                    <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                      <span>⚽</span> {targetTurf.name}
                    </h2>
                  </div>
                  <div className="bg-emerald-900 text-emerald-300 font-black px-3 py-1 text-sm rounded-[6px] border border-emerald-800 shrink-0">
                    ৳{targetTurf.baseRate.toLocaleString()}
                    <span className="text-[9px] font-semibold text-emerald-400">/hr flat</span>
                  </div>
                </div>

                <p className="text-xs text-neutral-200 font-light leading-relaxed">{targetTurf.description}</p>

                <div className="grid grid-cols-2 gap-4 text-xs font-medium text-neutral-100">
                  <div className="bg-emerald-950/40 p-2.5 rounded-[8px] border border-emerald-900/40">
                    <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">Physical Dimensions</span>
                    <p className="font-extrabold text-white mt-0.5">{targetTurf.dimensions}</p>
                  </div>
                  <div className="bg-emerald-950/40 p-2.5 rounded-[8px] border border-emerald-900/40">
                    <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold block">Capacity Format</span>
                    <p className="font-extrabold text-[#FF6F00] mt-0.5">{targetTurf.type}</p>
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-emerald-300 font-bold block">Provided Court Amenities</span>
                  <div className="flex flex-wrap gap-1.5">
                    {targetTurf.amenities.map((item) => (
                      <span key={item} className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-[4px] text-[10px] text-emerald-100 font-bold">
                        ✦ {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Long-term reserved slots */}
                <div className="bg-[#5c1c1c]/40 border-l-4 border-red-500/85 p-4 rounded-[8px] space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-red-300 font-extrabold block">
                    ⚠️ Permanent Allocated Reservations (Locked Slots)
                  </span>
                  {targetTurf.longTerm.map((lt, i) => (
                    <p key={i} className="text-xs text-red-100 font-medium">
                      Every <span className="font-extrabold underline">{lt.dayName} at {lt.timeSlot}</span> is reserved exclusively for{" "}
                      <strong className="text-white font-bold">{lt.team}</strong>.
                    </p>
                  ))}
                </div>

                {/* Facility badges */}
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-emerald-300 font-bold block">Complex-wide Facilities</span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeVenue.facilities.map((f) => (
                      <span key={f} className="bg-emerald-900/40 border border-emerald-800/40 px-2 py-0.5 rounded-[4px] text-[10px] text-emerald-200 font-semibold">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/15 text-[11px] text-emerald-100/40 space-y-1">
                <p>* Quality tournament training balls, premium colored bibs are always stocked and provided free.</p>
                <p>* Double-check occupancy on the map layout above after choosing your slot on the form.</p>
              </div>
            </div>
          </section>

          {/* ── RIGHT PANEL: Booking Form ───────────────────────────────────── */}
          <section
            id="booking-anchor"
            className="lg:w-2/5 bg-white flex flex-col border-t lg:border-t-0 lg:border-l border-gray-200/80 shadow-2xl"
          >
            {/* Venue photo — tight, no blank below */}
            <div className="relative w-full h-52 shrink-0 overflow-hidden">
              <img
                src={activeVenue.photoUrl}
                alt={`${activeVenue.name} pitch view`}
                className="w-full h-full object-cover"
                style={{ display: "block" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-white font-extrabold text-sm uppercase tracking-wide drop-shadow">
                  {activeVenue.name} — Pitch View
                </h3>
                <p className="text-[10px] text-gray-200/90">Real complex preview photo · {activeVenue.location}</p>
              </div>
              {/* Live stats bar over image bottom */}
              <div className="absolute top-3 right-3 flex gap-2">
                <span className="bg-black/50 backdrop-blur-sm text-emerald-300 text-[9px] font-black px-2 py-0.5 rounded-full border border-emerald-700/50">
                  ⭐ {activeVenue.rating}
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100 shrink-0">
              {[
                { icon: <CalendarCheck className="w-3.5 h-3.5" />, val: stats.totalToday, label: "Today's Bookings", color: "text-emerald-700" },
                { icon: <Hourglass className="w-3.5 h-3.5" />, val: stats.pendingToday, label: "Pending Today", color: "text-amber-600" },
                { icon: <CheckCircle className="w-3.5 h-3.5" />, val: stats.confirmedToday, label: "Confirmed Today", color: "text-emerald-700" },
              ].map((s, i) => (
                <div key={i} className="p-3 flex flex-col items-center text-center">
                  <div className={`${s.color} mb-0.5`}>{s.icon}</div>
                  <span className={`text-lg font-black ${s.color}`}>{s.val}</span>
                  <span className="text-[8px] uppercase tracking-wide text-neutral-400 font-bold leading-tight">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Form area — natural height, does not stretch */}
            <div className="p-6 sm:p-8 shrink-0">
              {isSuccess ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-4">⚽</div>
                  <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Booking Request Logged!</h3>
                  <p className="text-neutral-500 text-sm mt-3 leading-relaxed">
                    Your advance deposit has been processed. Our manager will confirm your slot shortly on{" "}
                    <strong className="text-[#1B5E20]">{phone}</strong>.
                  </p>
                  <div className="mt-6 p-4 rounded-[10px] bg-neutral-50 border border-neutral-100 text-left text-xs space-y-2 text-neutral-600">
                    <p><strong>Indoor Pitch:</strong>{" "}
                      <span className="font-extrabold text-[#1B5E20]">
                        {VENUES.flatMap((v) => v.turfs).find((t) => t.id === selectedTurfId)?.name}
                      </span>
                    </p>
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Date:</strong> {bookingDate}</p>
                    <p><strong>Hourly Slot:</strong> {timeSlot}</p>
                    <p><strong>Rate:</strong> ৳{VENUES.flatMap((v) => v.turfs).find((t) => t.id === selectedTurfId)?.baseRate.toLocaleString()}/hour flat fee</p>
                    <p><strong>Advance Deposit:</strong> ৳{advanceAmount} via {payMethod} · TXID: {payTxid}</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setBookingDate(""); setTimeSlot(""); setPayTxid(""); setPayNumber("");
                    }}
                    className="w-full bg-[#FF6F00] hover:bg-[#e65b00] text-white font-bold py-3.5 rounded-[10px] shadow-lg transition-all active:scale-[0.98] mt-6 uppercase tracking-widest text-xs select-none cursor-pointer"
                  >
                    Select Another Slot
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-5">
                    <h2 className="text-2xl font-extrabold text-gray-950 tracking-tight">Reserve Your Pitch</h2>
                    <p className="text-gray-500 mt-1 text-xs leading-relaxed">
                      {currentUser
                        ? "Select date, preferred turf and hourly slot below. 50% advance deposit required."
                        : "Sign in or register first, then book your preferred turf slot."}
                    </p>
                  </div>

                  {generalError && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-[10px] border-l-4 border-red-500 text-xs font-semibold mb-5 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{generalError}</span>
                    </div>
                  )}

                  <form onSubmit={handleInitiateBooking} className="space-y-5">

                    {/* Step 1: Turf picker */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">1. Preferred Turf Pitch</label>
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-extrabold px-1.5 py-0.5 rounded uppercase">
                          📍 {activeVenue.name}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {activeTurfs.map((t) => {
                          const isSel = selectedTurfId === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setSelectedTurfId(t.id)}
                              className={`text-left p-3 rounded-[10px] border transition duration-100 flex items-center justify-between cursor-pointer ${
                                isSel
                                  ? "border-[#1B5E20] bg-emerald-50/50 shadow-sm ring-1 ring-[#1B5E20]/20"
                                  : "border-gray-200 hover:border-gray-300"
                              }`}
                            >
                              <div>
                                <span className="font-extrabold text-xs text-neutral-900 block">{t.name}</span>
                                <span className="text-[10px] text-neutral-500 block -mt-0.5">{t.dimensions} • {t.type}</span>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="text-xs font-extrabold text-[#1B5E20] block">৳{t.baseRate}</span>
                                <span className="text-[8px] uppercase tracking-wider text-[#FF6F00] font-black">
                                  {isSel ? "👉 SELECTED" : "CHOOSE"}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Customer Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Full Name</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          placeholder="Your Name (e.g. Mr. Shrabon)"
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-sm ${formErrors.name ? "border-red-400" : "border-gray-200"}`}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      {formErrors.name && <p className="text-xs text-red-600 font-medium">{formErrors.name}</p>}
                    </div>

                    {/* Step 3: Phone */}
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
                          className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-sm ${formErrors.phone ? "border-red-400" : "border-gray-200"}`}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      {formErrors.phone && <p className="text-xs text-red-600 font-medium">{formErrors.phone}</p>}
                    </div>

                    {/* Step 4: Date & Slot */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Booking Date</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                            <Calendar className="w-4 h-4" />
                          </span>
                          <input
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            className={`w-full pl-9 pr-2 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-xs ${formErrors.booking_date ? "border-red-400" : "border-gray-200"}`}
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                          />
                        </div>
                        {formErrors.booking_date && <p className="text-xs text-red-600 font-medium">{formErrors.booking_date}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Hourly Slot</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-400 pointer-events-none">
                            <Clock className="w-4 h-4" />
                          </span>
                          <select
                            className={`w-full pl-9 pr-2 py-2.5 bg-gray-50 border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#1B5E20] focus:border-transparent transition-all text-xs appearance-none ${formErrors.time_slot ? "border-red-400" : "border-gray-200"}`}
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                          >
                            <option value="">Select slot</option>
                            {availableSlots.map((s) => {
                              const booked = isTurfBooked(selectedTurfId, bookingDate, s);
                              const perm = isSlotPermanent(selectedTurfId, bookingDate, s);
                              return (
                                <option key={s} value={s} disabled={booked || perm}>
                                  {s}{booked ? " (Booked)" : perm ? " (Reserved)" : ""}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        {formErrors.time_slot && <p className="text-xs text-red-600 font-medium">{formErrors.time_slot}</p>}
                      </div>
                    </div>

                    {/* Advance payment info notice */}
                    {targetTurf && (
                      <div className="bg-amber-50 border border-amber-200 rounded-[8px] p-3 flex items-start gap-2">
                        <CreditCard className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[9px] font-black text-amber-700 uppercase tracking-wider block">Advance Deposit Required</span>
                          <span className="text-[10px] text-amber-700">
                            50% advance (৳{Math.round(targetTurf.baseRate * 0.5)}) via bKash/Nagad/Rocket/Card required to confirm slot.
                          </span>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#1B5E20] hover:bg-[#14451a] disabled:bg-gray-300 text-white font-bold py-3.5 rounded-[10px] shadow-lg transition-all active:scale-[0.98] uppercase tracking-widest text-xs select-none cursor-pointer"
                    >
                      {isSubmitting
                        ? "Processing..."
                        : !currentUser
                        ? "🔒 Sign In to Book Pitch"
                        : "Proceed to Advance Payment →"}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* ── LEAFLET MAP — fills all remaining blank space in the right panel ── */}
            <div id="map-section" className="flex-1 min-h-0 flex flex-col border-t border-gray-100">
              {/* Compact header strip */}
              <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-100 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-800">📍 Live Sylhet Venue Map</span>
                </div>
                <span className="text-[8px] text-neutral-400 font-medium">Goal Station · Sports World · Indoor Park</span>
              </div>
              {/* Full map fill */}
              <div ref={mapContainerRef} className="flex-1 min-h-0 w-full" />
            </div>

          </section>
        </main>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          CUSTOMER DASHBOARD PANEL
      ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "customer_panel" && currentUser && (
        <main className="flex-grow max-w-5xl w-full mx-auto p-6 sm:p-10 space-y-6">
          <div className="bg-white p-6 rounded-[14px] border border-gray-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest font-black text-emerald-700">Registered Client Profile</span>
              <h2 className="text-2xl font-black text-neutral-800">{currentUser.name}</h2>
              <p className="text-xs text-neutral-400 mt-0.5">View booking statuses, advance transaction details, and cancellation logs below.</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-3 py-1 rounded-[6px] font-bold block">Customer</span>
              <span className="text-[10px] text-neutral-500 block mt-1">@{currentUser.username}</span>
            </div>
          </div>

          <div className="bg-white rounded-[14px] border border-gray-200/90 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xs font-black uppercase text-neutral-600 tracking-wider">Reservation & Payment Logs</h3>
              <span className="text-[10px] bg-emerald-700 text-white font-bold px-2 py-0.5 rounded-[4px]">
                {bookings.filter((b) => b.customer_username === currentUser.username).length} slots
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-neutral-100/50 text-neutral-500 font-bold border-b border-neutral-200 text-[10px] uppercase tracking-wide">
                    <th className="p-3">Ref</th>
                    <th className="p-3">Venue / Pitch</th>
                    <th className="p-3">Date & Slot</th>
                    <th className="p-3">Advance Paid</th>
                    <th className="p-3">TXID</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Cancel</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.filter((b) => b.customer_username === currentUser.username).length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center p-8 text-neutral-400">
                        No bookings found. <button onClick={scrollToBooking} className="text-emerald-700 underline cursor-pointer font-bold">Book a slot now →</button>
                      </td>
                    </tr>
                  ) : (
                    bookings
                      .filter((b) => b.customer_username === currentUser.username)
                      .map((b) => {
                        const info = getTurfNameAndVenue(b.turf_id);
                        return (
                          <tr key={b.id} className="hover:bg-neutral-50/50">
                            <td className="p-3 font-mono text-neutral-400">#TS-{String(b.id).padStart(4, "0")}</td>
                            <td className="p-3">
                              <span className="font-extrabold text-neutral-800 block">{info.venueName}</span>
                              <span className="text-[10px] text-neutral-500">{info.turfName}</span>
                            </td>
                            <td className="p-3">
                              <span className="block font-bold text-neutral-700">{b.booking_date}</span>
                              <span className="text-[10px] text-neutral-500 font-mono">{b.time_slot}</span>
                            </td>
                            <td className="p-3">
                              <span className="font-bold text-emerald-800">৳{b.payment_amount || "—"}</span>
                              <span className="text-[9px] text-neutral-400 block font-bold uppercase">{b.payment_method || ""}</span>
                            </td>
                            <td className="p-3 font-mono text-[10px] text-neutral-500">{b.payment_txid || "n/a"}</td>
                            <td className="p-3">
                              <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold ${b.status === "Confirmed" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                                {b.status}
                              </span>
                            </td>
                            <td className="p-3">
                              <button onClick={() => handleDeleteBooking(b.id)} className="text-red-500 hover:text-red-700 hover:underline font-extrabold cursor-pointer">
                                Cancel
                              </button>
                            </td>
                          </tr>
                        );
                      })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          TURF OWNER PANEL
      ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "owner_panel" && currentUser && (
        <main className="flex-grow max-w-5xl w-full mx-auto p-6 sm:p-10 space-y-6">
          <div className="bg-white p-6 rounded-[14px] border border-gray-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest font-black text-amber-700">Venue Vendor Panel</span>
              <h2 className="text-2xl font-black text-neutral-800">{currentUser.name} Operations</h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Managing complex: <strong className="text-emerald-700 uppercase">{currentUser.owned_venue_id?.replace(/_/g, " ")}</strong>
              </p>
            </div>
            <span className="text-[10px] bg-amber-100 text-amber-800 px-3 py-1 rounded-[6px] font-bold">Turf Owner</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "Complex Revenue",
                val: `৳${bookings.filter((b) => b.turf_id.startsWith(currentUser.owned_venue_id || "")).reduce((a, b) => a + (b.payment_amount || 0), 0).toLocaleString()}`,
                color: "text-emerald-800",
              },
              {
                label: "Total Bookings",
                val: bookings.filter((b) => b.turf_id.startsWith(currentUser.owned_venue_id || "")).length,
                color: "text-neutral-800",
              },
              {
                label: "Pending Actions",
                val: bookings.filter((b) => b.turf_id.startsWith(currentUser.owned_venue_id || "") && b.status === "Pending").length,
                color: "text-amber-600",
              },
            ].map((s) => (
              <div key={s.label} className="bg-white p-4 rounded-[12px] border border-gray-200/80 shadow-sm">
                <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">{s.label}</span>
                <span className={`text-xl font-black ${s.color} block mt-1`}>{s.val}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[14px] border border-gray-200/90 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-xs font-black uppercase text-neutral-600 tracking-wider">
                Booking List — {currentUser.owned_venue_id?.replace(/_/g, " ")}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-neutral-100/50 text-neutral-500 font-bold border-b border-neutral-200 text-[10px] uppercase tracking-wide">
                    <th className="p-3">Ref</th>
                    <th className="p-3">Pitch</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Date & Slot</th>
                    <th className="p-3">Advance</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings
                    .filter((b) => b.turf_id.startsWith(currentUser.owned_venue_id || ""))
                    .map((b) => {
                      const info = getTurfNameAndVenue(b.turf_id);
                      return (
                        <tr key={b.id} className="hover:bg-neutral-50/50">
                          <td className="p-3 font-mono text-neutral-400">#TS-{String(b.id).padStart(4, "0")}</td>
                          <td className="p-3 font-bold text-neutral-800">{info.turfName}</td>
                          <td className="p-3">
                            <span className="font-bold text-neutral-700 block">{b.name}</span>
                            <span className="text-[10px] text-neutral-500">📞 {b.phone}</span>
                          </td>
                          <td className="p-3">
                            <span className="block font-bold text-neutral-700">{b.booking_date}</span>
                            <span className="text-[10px] text-neutral-500 font-mono">{b.time_slot}</span>
                          </td>
                          <td className="p-3 font-bold text-emerald-800">৳{b.payment_amount || "—"} ({b.payment_method || "—"})</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold ${b.status === "Confirmed" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="p-3 flex gap-2">
                            {b.status === "Pending" && (
                              <button onClick={() => handleConfirmBooking(b.id)} className="bg-emerald-700 text-white px-2.5 py-1 rounded-[4px] font-bold hover:bg-emerald-800 cursor-pointer text-[10px]">
                                Confirm
                              </button>
                            )}
                            <button onClick={() => handleDeleteBooking(b.id)} className="bg-red-50 text-red-600 px-2.5 py-1 rounded-[4px] font-bold hover:bg-red-600 hover:text-white cursor-pointer text-[10px]">
                              Cancel
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  {bookings.filter((b) => b.turf_id.startsWith(currentUser.owned_venue_id || "")).length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center p-6 text-neutral-400">No bookings found for your complex pitches.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          SUPER ADMIN PANEL
      ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === "admin_panel" && currentUser?.role === "admin" && (
        <main className="flex-grow max-w-5xl w-full mx-auto p-6 sm:p-10 space-y-6">
          <div className="bg-white p-6 rounded-[14px] border border-gray-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest font-black text-red-600 animate-pulse">Super Admin Console</span>
              <h2 className="text-2xl font-black text-neutral-800">Master Platform Operations</h2>
              <p className="text-xs text-neutral-400 mt-0.5">Global booking datasets, system revenue, and vendor oversight.</p>
            </div>
            <span className="text-[10px] bg-red-100 text-red-800 px-3 py-1 rounded-[6px] font-bold">Platform Admin</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Bookings", val: bookings.length, color: "text-neutral-800" },
              { label: "Today's Bookings", val: stats.totalToday, color: "text-emerald-800" },
              { label: "Global Revenue", val: `৳${bookings.reduce((a, b) => a + (b.payment_amount || 0), 0).toLocaleString()}`, color: "text-emerald-800" },
              { label: "Pending Approvals", val: bookings.filter((b) => b.status === "Pending").length, color: "text-amber-600" },
            ].map((s) => (
              <div key={s.label} className="bg-white p-4 rounded-[12px] border border-gray-200/80 shadow-sm">
                <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">{s.label}</span>
                <span className={`text-xl font-black ${s.color} block mt-1`}>{s.val}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[14px] border border-gray-200/90 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-gray-50 border-b border-gray-200">
              <h3 className="text-xs font-black uppercase text-neutral-600 tracking-wider">System-wide Bookings Register</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-neutral-100/50 text-neutral-500 font-bold border-b border-neutral-200 text-[10px] uppercase tracking-wide">
                    <th className="p-3">Ref</th>
                    <th className="p-3">Venue / Pitch</th>
                    <th className="p-3">Client Details</th>
                    <th className="p-3">Date & Slot</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map((b) => {
                    const info = getTurfNameAndVenue(b.turf_id);
                    return (
                      <tr key={b.id} className="hover:bg-neutral-50/50">
                        <td className="p-3 font-mono text-neutral-400">#TS-{String(b.id).padStart(4, "0")}</td>
                        <td className="p-3">
                          <span className="font-extrabold text-neutral-800 block">{info.venueName}</span>
                          <span className="text-[10px] text-neutral-500">{info.turfName}</span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-neutral-700 block">{b.name}</span>
                          <span className="text-[10px] text-neutral-500">📞 {b.phone}</span>
                        </td>
                        <td className="p-3">
                          <span className="block font-bold text-neutral-700">{b.booking_date}</span>
                          <span className="text-[10px] text-neutral-500 font-mono">{b.time_slot}</span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-emerald-800 block">৳{b.payment_amount || "—"}</span>
                          <span className="text-[9px] text-neutral-400">{b.payment_method || ""} · {b.payment_txid || ""}</span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold ${b.status === "Confirmed" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="p-3 flex gap-2">
                          {b.status === "Pending" && (
                            <button onClick={() => handleConfirmBooking(b.id)} className="bg-emerald-700 text-white px-2 py-0.5 rounded font-bold hover:bg-emerald-800 cursor-pointer text-[10px]">
                              Confirm
                            </button>
                          )}
                          <button onClick={() => handleDeleteBooking(b.id)} className="bg-red-50 text-red-600 px-2 py-0.5 rounded font-bold hover:bg-red-600 hover:text-white cursor-pointer text-[10px]">
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {bookings.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center p-8 text-neutral-400">No bookings in the system yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* ─── FOOTER ─── */}
      <footer className="bg-neutral-900 text-gray-400 text-xs py-8 px-6 sm:px-12 border-t border-neutral-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-white font-extrabold tracking-tight block">
              Turf<span className="text-[#FF6F00]">Spot</span> Bangladesh
            </span>
            <p className="text-[10px] text-gray-500 mt-0.5">© 2026 TurfSpot. All rights reserved. Operating under license in Sylhet division.</p>
          </div>
          <div className="flex gap-5">
            <button onClick={() => alert("Security Policy:\nAll transaction data is processed using end-to-end simulated encryption. User credentials are stored locally with strict authorization checks.")} className="hover:text-white cursor-pointer transition">Security Policy</button>
            <button onClick={() => alert("Terms of Service:\n1. Bookings are subject to advance payment verification.\n2. Cancellation must be requested at least 2 hours before the slot time.")} className="hover:text-white cursor-pointer transition">Terms of Service</button>
            <button onClick={() => alert("Sylhet Office Address:\nEast Darga Gate, Sylhet 3100, Bangladesh.\nContact: +880 1735-510685")} className="hover:text-white cursor-pointer transition">Sylhet Office</button>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════════════════════════════════
          AUTH MODAL
      ════════════════════════════════════════════════════════════════════════ */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[16px] max-w-sm w-full p-7 shadow-2xl relative border border-gray-150">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-extrabold cursor-pointer leading-none">✕</button>

            <div className="mb-5">
              <div className="flex gap-1 mb-1">
                <span className="w-7 h-7 bg-[#1B5E20] rounded-[6px] flex items-center justify-center text-white font-black text-sm">T</span>
              </div>
              <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">
                {authMode === "login" ? "Sign In to TurfSpot" : "Create an Account"}
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {authMode === "login"
                  ? "Enter your credentials to continue."
                  : "Register a new customer profile."}
              </p>
            </div>

            {authError && (
              <div className="bg-amber-50 text-amber-800 border-l-4 border-amber-500 p-3 rounded text-[11px] font-semibold mb-4 flex items-start gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === "register" && (
                <>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input type="text" value={authName} onChange={(e) => setAuthName(e.target.value)} placeholder="e.g. Sukanto Shrabon" required
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Mobile Number</label>
                    <input type="text" value={authPhone} onChange={(e) => setAuthPhone(e.target.value)} placeholder="01XXXXXXXXX" required
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
                  </div>
                </>
              )}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Username</label>
                <input type="text" value={authUsername} onChange={(e) => setAuthUsername(e.target.value)} placeholder={authMode === "login" ? "admin / owner_goal / customer" : "choose a username"} required
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                <input type="password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} placeholder="••••••••" required
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
              </div>

              {authMode === "login" && (
                <div className="text-[9px] text-neutral-400 bg-neutral-50 rounded-[6px] p-2.5 border border-neutral-100 space-y-0.5">
                  <p className="font-extrabold text-neutral-500 mb-1">Default credentials:</p>
                  <p>Admin: <code className="text-neutral-700">admin</code> / <code className="text-neutral-700">admin123</code></p>
                  <p>Owner 1: <code className="text-neutral-700">owner_goal</code> / <code className="text-neutral-700">owner123</code></p>
                  <p>Owner 2: <code className="text-neutral-700">owner_sports</code> / <code className="text-neutral-700">owner123</code></p>
                  <p>Customer: <code className="text-neutral-700">customer</code> / <code className="text-neutral-700">customer123</code></p>
                </div>
              )}

              <button type="submit" className="w-full bg-[#1B5E20] hover:bg-[#14451a] text-white font-bold py-3 rounded-[10px] shadow-lg uppercase tracking-widest text-xs cursor-pointer transition">
                {authMode === "login" ? "Sign In" : "Register & Sign In"}
              </button>

              <div className="text-center pt-1">
                <span className="text-[10px] text-neutral-400">
                  {authMode === "login" ? "New here? " : "Already have an account? "}
                  <button type="button" onClick={() => { setAuthMode(authMode === "login" ? "register" : "login"); setAuthError(""); }}
                    className="text-[#1B5E20] hover:underline font-bold cursor-pointer">
                    {authMode === "login" ? "Create an account" : "Sign in here"}
                  </button>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          ADVANCE PAYMENT MODAL
      ════════════════════════════════════════════════════════════════════════ */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[16px] max-w-sm w-full p-7 shadow-2xl relative border border-gray-150">
            <button onClick={() => setShowPaymentModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-extrabold cursor-pointer leading-none">✕</button>

            <div className="mb-5">
              <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Advance Deposit</h3>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                A 50% advance deposit of <strong className="text-[#1B5E20]">৳{advanceAmount}</strong> is required to secure your booking slot.
              </p>
            </div>

            <div className="space-y-4">
              {/* Gateway buttons */}
              <div>
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Payment Method</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["bKash", "Nagad", "Rocket", "Card"] as const).map((m) => (
                    <button key={m} type="button" onClick={() => setPayMethod(m)}
                      className={`py-2 rounded-[6px] text-[10px] font-black uppercase border transition cursor-pointer ${payMethod === m ? "bg-[#FF6F00] text-white border-[#FF6F00]" : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:border-neutral-300"}`}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-[8px] border border-emerald-100 text-[10px] text-emerald-800 leading-relaxed">
                📲 Send <strong>৳{advanceAmount}</strong> to merchant wallet <strong>01735-510685</strong> via <strong>{payMethod}</strong>, then fill in your account number and TXID below.
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Your {payMethod} Number</label>
                <input type="text" value={payNumber} onChange={(e) => setPayNumber(e.target.value)} placeholder="01XXXXXXXXX" required
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Transaction ID (TXID)</label>
                <input type="text" value={payTxid} onChange={(e) => setPayTxid(e.target.value)} placeholder="e.g. BKX178427" required
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B5E20]" />
              </div>

              <button onClick={handleFinalizeBooking} disabled={isSubmitting}
                className="w-full bg-[#1B5E20] hover:bg-[#14451a] disabled:bg-gray-300 text-white font-bold py-3.5 rounded-[10px] shadow-lg uppercase tracking-widest text-xs cursor-pointer transition">
                {isSubmitting ? "Processing..." : "Confirm Deposit & Book Pitch →"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
