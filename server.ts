import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simulated persistent data stores
const BOOKINGS_DB_PATH = path.join(process.cwd(), "src", "bookings_db.json");
const USERS_DB_PATH = path.join(process.cwd(), "src", "users_db.json");

interface Booking {
  id: number;
  name: string;
  phone: string;
  booking_date: string;
  time_slot: string;
  turf_id: string; // "goal_station_alpha", "sports_world_beta", etc.
  status: "Pending" | "Confirmed";
  created_at: string;
  customer_username?: string;
  payment_amount: number;
  payment_method: string;
  payment_txid: string;
  payment_status: "Paid" | "Unpaid";
}

interface User {
  username: string;
  password_hash: string;
  role: "admin" | "owner" | "customer";
  name: string;
  phone?: string;
  owned_venue_id?: string; // For owners: "goal_station", "sports_world", "indoor_park"
}

// Check if booking is in a permanent/long-term reserved slot
function isPermanentBooking(turfId: string, dateStr: string, timeSlot: string): boolean {
  try {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return false;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const dayOfWeek = new Date(year, month, day).getDay(); // 0 Sunday, etc.

    // Normalize IDs to check slots
    const normId = turfId.replace(/^(mirpur_|banani_|gulshan_|dhanmondi_|goal_station_|sports_world_|indoor_park_)/, "");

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

// Ensure database files exist
function initDatabases() {
  const dir = path.dirname(BOOKINGS_DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Init Bookings
  if (!fs.existsSync(BOOKINGS_DB_PATH)) {
    const todayStr = new Date().toISOString().split("T")[0];
    const initialRecords: Booking[] = [
      {
        id: 1,
        name: "Sajid Hasan",
        phone: "01755123456",
        booking_date: todayStr,
        time_slot: "02:00 PM - 03:00 PM",
        turf_id: "goal_station_alpha",
        status: "Confirmed",
        created_at: new Date().toISOString(),
        customer_username: "customer",
        payment_amount: 600,
        payment_method: "bKash",
        payment_txid: "BKX123456",
        payment_status: "Paid"
      },
      {
        id: 2,
        name: "Ishraq Ahmed",
        phone: "01811987654",
        booking_date: todayStr,
        time_slot: "07:00 PM - 08:00 PM",
        turf_id: "sports_world_alpha",
        status: "Pending",
        created_at: new Date().toISOString(),
        customer_username: "customer",
        payment_amount: 700,
        payment_method: "Nagad",
        payment_txid: "NGD987654",
        payment_status: "Paid"
      }
    ];
    fs.writeFileSync(BOOKINGS_DB_PATH, JSON.stringify(initialRecords, null, 2), "utf8");
  }

  // Init Users
  if (!fs.existsSync(USERS_DB_PATH)) {
    const initialUsers: User[] = [
      {
        username: "admin",
        password_hash: "admin123", // Simple plain password for mock simulation
        role: "admin",
        name: "System Administrator"
      },
      {
        username: "owner_goal",
        password_hash: "owner123",
        role: "owner",
        name: "Sukanto Shrabon",
        owned_venue_id: "goal_station"
      },
      {
        username: "owner_sports",
        password_hash: "owner123",
        role: "owner",
        name: "Ratul Chakraborty",
        owned_venue_id: "sports_world"
      },
      {
        username: "owner_indoor",
        password_hash: "owner123",
        role: "owner",
        name: "Tanvir Tanim",
        owned_venue_id: "indoor_park"
      },
      {
        username: "customer",
        password_hash: "customer123",
        role: "customer",
        name: "Regular Customer",
        phone: "01712345678"
      }
    ];
    fs.writeFileSync(USERS_DB_PATH, JSON.stringify(initialUsers, null, 2), "utf8");
  }
}

function readBookings(): Booking[] {
  initDatabases();
  try {
    const data = fs.readFileSync(BOOKINGS_DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeBookings(bookings: Booking[]) {
  fs.writeFileSync(BOOKINGS_DB_PATH, JSON.stringify(bookings, null, 2), "utf8");
}

function readUsers(): User[] {
  initDatabases();
  try {
    const data = fs.readFileSync(USERS_DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeUsers(users: User[]) {
  fs.writeFileSync(USERS_DB_PATH, JSON.stringify(users, null, 2), "utf8");
}

// --- API ENDPOINTS ---

// Generic Stats Summary (For Super Admin or public metrics)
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
  const sorted = [...bookings].sort((a, b) => {
    if (a.booking_date !== b.booking_date) {
      return a.booking_date.localeCompare(b.booking_date);
    }
    return a.time_slot.localeCompare(b.time_slot);
  });
  res.json(sorted);
});

// Authentication endpoints
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const users = readUsers();
  const found = users.find(u => u.username === username && u.password_hash === password);

  if (found) {
    res.json({
      success: true,
      user: {
        username: found.username,
        role: found.role,
        name: found.name,
        phone: found.phone,
        owned_venue_id: found.owned_venue_id
      }
    });
  } else {
    res.json({ success: false, message: "Invalid username or password." });
  }
});

app.post("/api/register", (req, res) => {
  const { username, password, name, phone, role = "customer" } = req.body;
  const users = readUsers();

  if (users.some(u => u.username === username)) {
    return res.json({ success: false, message: "Username already exists." });
  }

  const newUser: User = {
    username,
    password_hash: password,
    role: role as "customer",
    name,
    phone
  };

  users.push(newUser);
  writeUsers(users);

  res.json({
    success: true,
    user: {
      username: newUser.username,
      role: newUser.role,
      name: newUser.name,
      phone: newUser.phone
    }
  });
});

// Submit a booking
app.post("/api/bookings", (req, res) => {
  const { name, phone, booking_date, time_slot, turf_id, customer_username, payment_amount, payment_method, payment_txid } = req.body;

  // Validation checks
  if (!name || name.trim().length < 2) {
    return res.status(200).json({ success: false, error: "validation", field: "name", message: "Name must be at least 2 characters." });
  }

  const phonePattern = /^01\d{9}$/;
  if (!phone || !phonePattern.test(phone.trim())) {
    return res.status(200).json({ success: false, error: "validation", field: "phone", message: "Phone number must be 11 digits starting with 01." });
  }

  if (!booking_date) {
    return res.status(200).json({ success: false, error: "validation", field: "booking_date", message: "Please select a date." });
  }

  const todayStr = new Date().toISOString().split("T")[0];
  if (booking_date < todayStr) {
    return res.status(200).json({ success: false, error: "validation", field: "booking_date", message: "Booking date cannot be in the past." });
  }

  if (!time_slot) {
    return res.status(200).json({ success: false, error: "validation", field: "time_slot", message: "Please select a valid time slot." });
  }

  if (isPermanentBooking(turf_id, booking_date, time_slot)) {
    return res.status(200).json({ success: false, error: "permanent_reserved", message: "This slot is permanently reserved." });
  }

  const bookings = readBookings();
  const isTaken = bookings.some(
    b => b.booking_date === booking_date && b.time_slot === time_slot && b.turf_id === turf_id
  );

  if (isTaken) {
    return res.status(200).json({ success: false, error: "slot_taken" });
  }

  // Create booking
  const newBooking: Booking = {
    id: bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1,
    name: name.trim(),
    phone: phone.trim(),
    booking_date,
    time_slot,
    turf_id,
    status: "Pending",
    created_at: new Date().toISOString(),
    customer_username,
    payment_amount: payment_amount || 0,
    payment_method: payment_method || "None",
    payment_txid: payment_txid || "",
    payment_status: payment_txid ? "Paid" : "Unpaid"
  };

  bookings.push(newBooking);
  writeBookings(bookings);

  res.json({ success: true, booking: newBooking });
});

// Confirm/Verify booking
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

// Cancel / delete booking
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
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
