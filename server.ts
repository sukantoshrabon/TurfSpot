import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Path for simulated persistent data store
const DB_PATH = path.join(process.cwd(), "src", "bookings_db.json");

interface Booking {
  id: number;
  name: string;
  phone: string;
  booking_date: string;
  time_slot: string;
  turf_id: string; // "alpha" | "beta" | "gamma"
  status: "Pending" | "Confirmed";
  created_at: string;
}

// Check if booking is in a permanent/long-term reserved slot
function isPermanentBooking(turfId: string, dateStr: string, timeSlot: string): boolean {
  try {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return false;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const dayOfWeek = new Date(year, month, day).getDay(); // 0 is Sunday, 4 is Thursday, 5 is Friday

    const normId = turfId.replace(/^(mirpur_|banani_|gulshan_|dhanmondi_)/, "");

    if (normId === "alpha" && dayOfWeek === 5 && timeSlot === "07:00 PM - 08:00 PM") {
      return true;
    }
    if (normId === "beta" && dayOfWeek === 4 && timeSlot === "08:00 PM - 09:00 PM") {
      return true;
    }
    if (normId === "gamma" && dayOfWeek === 0 && timeSlot === "06:00 PM - 07:00 PM") {
      return true;
    }
  } catch (e) {
    return false;
  }
  return false;
}

// Ensure database file exists with initial sample records
function initDatabase() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(DB_PATH)) {
    const todayStr = new Date().toISOString().split("T")[0];
    const initialRecords: Booking[] = [
      {
        id: 1,
        name: "Sajid Hasan",
        phone: "01755123456",
        booking_date: todayStr,
        time_slot: "02:00 PM - 03:00 PM",
        turf_id: "alpha",
        status: "Confirmed",
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        name: "Ishraq Ahmed",
        phone: "01811987654",
        booking_date: todayStr,
        time_slot: "07:00 PM - 08:00 PM",
        turf_id: "alpha",
        status: "Pending",
        created_at: new Date().toISOString()
      },
      {
        id: 3,
        name: "Fahim Shahriar",
        phone: "01944556677",
        booking_date: todayStr,
        time_slot: "09:00 PM - 10:00 PM",
        turf_id: "beta",
        status: "Pending",
        created_at: new Date().toISOString()
      }
    ];
    fs.writeFileSync(DB_PATH, JSON.stringify(initialRecords, null, 2), "utf8");
  }
}

function readBookings(): Booking[] {
  initDatabase();
  try {
    const data = fs.readFileSync(DB_PATH, "utf8");
    const parsed: Booking[] = JSON.parse(data);
    return parsed.map(b => ({
      ...b,
      turf_id: b.turf_id || "alpha" // Fallback back-compatibility
    }));
  } catch (err) {
    return [];
  }
}

function writeBookings(bookings: Booking[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(bookings, null, 2), "utf8");
}

// --- API ENDPOINTS ---

// Get stats summary (Today's Bookings, Pending Today, Confirmed Today)
app.get("/api/stats", (req, res) => {
  const bookings = readBookings();
  const todayStr = new Date().toISOString().split("T")[0];

  const todayBookings = bookings.filter(b => b.booking_date === todayStr);
  const totalToday = todayBookings.length;
  const pendingToday = todayBookings.filter(b => b.status === "Pending").length;
  const confirmedToday = todayBookings.filter(b => b.status === "Confirmed").length;

  res.json({
    totalToday,
    pendingToday,
    confirmedToday
  });
});

// List all bookings
app.get("/api/bookings", (req, res) => {
  const bookings = readBookings();
  // Sort by date ascending, then slot ascending
  const sorted = [...bookings].sort((a, b) => {
    if (a.booking_date !== b.booking_date) {
      return a.booking_date.localeCompare(b.booking_date);
    }
    return a.time_slot.localeCompare(b.time_slot);
  });
  res.json(sorted);
});

// Create/Submit a booking
app.post("/api/bookings", (req, res) => {
  const { name, phone, booking_date, time_slot, turf_id = "alpha" } = req.body;

  // Server-side validation matching PHP rules
  if (!name || name.trim().length < 2) {
    return res.status(200).json({
      success: false,
      error: "validation",
      field: "name",
      message: "Name must be at least 2 characters."
    });
  }

  const phonePattern = /^01\d{9}$/;
  if (!phone || !phonePattern.test(phone.trim())) {
    return res.status(200).json({
      success: false,
      error: "validation",
      field: "phone",
      message: "Phone number must be exactly 11 digits starting with 01."
    });
  }

  if (!booking_date) {
    return res.status(200).json({
      success: false,
      error: "validation",
      field: "booking_date",
      message: "Please select a date."
    });
  }

  const todayStr = new Date().toISOString().split("T")[0];
  if (booking_date < todayStr) {
    return res.status(200).json({
      success: false,
      error: "validation",
      field: "booking_date",
      message: "Booking date cannot be in the past."
    });
  }

  if (!time_slot) {
    return res.status(200).json({
      success: false,
      error: "validation",
      field: "time_slot",
      message: "Please select a valid time slot."
    });
  }

  // Permanent/long-term check
  if (isPermanentBooking(turf_id, booking_date, time_slot)) {
    return res.status(200).json({
      success: false,
      error: "permanent_reserved",
      message: "This slot is permanently reserved for long-term academy leagues for this Turf."
    });
  }

  const bookings = readBookings();

  // Double booking check per turf
  const isTaken = bookings.some(
    b => b.booking_date === booking_date && b.time_slot === time_slot && b.turf_id === turf_id
  );

  if (isTaken) {
    return res.status(200).json({
      success: false,
      error: "slot_taken"
    });
  }

  // Insert successful booking
  const newBooking: Booking = {
    id: bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1,
    name: name.trim(),
    phone: phone.trim(),
    booking_date,
    time_slot,
    turf_id,
    status: "Pending",
    created_at: new Date().toISOString()
  };

  bookings.push(newBooking);
  writeBookings(bookings);

  res.json({ success: true });
});

// Admin Authentication LOGIN
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  
  if (username === "admin" && password === "admin123") {
    res.json({ success: true, username: "admin" });
  } else {
    res.json({ success: false, message: "Invalid username or password." });
  }
});

// Confirm booking status
app.post("/api/bookings/:id/confirm", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const bookings = readBookings();
  const index = bookings.findIndex(b => b.id === id);

  if (index !== -1) {
    bookings[index].status = "Confirmed";
    writeBookings(bookings);
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, error: "Booking not found." });
  }
});

// Delete booking status
app.delete("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const bookings = readBookings();
  const filtered = bookings.filter(b => b.id !== id);

  if (filtered.length !== bookings.length) {
    writeBookings(filtered);
    res.json({ success: true });
  } else {
    res.status(404).json({ success: false, error: "Booking not found." });
  }
});

// --- Vite & Client Side Asset Integration ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fulfilled Fullstack mock engine running at http://localhost:${PORT}`);
  });
}

startServer();
