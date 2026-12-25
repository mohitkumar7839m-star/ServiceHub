const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "SWYNEX-Build-responsive-pages");
const SERVICES_FILE = path.join(ROOT, "data", "services.json");
const PORT = Number(process.env.PORT || 3000);
const bookings = [];

const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml"
};
function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
  res.end(JSON.stringify(data));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try { resolve(JSON.parse(body || "{}")); }
      catch { reject(new Error("Request body must be valid JSON.")); }
    });
    req.on("error", reject);
  });
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
    return res.end();
  }

  if (url.pathname === "/api/services" && req.method === "GET") {
    try {
      const services = JSON.parse(fs.readFileSync(SERVICES_FILE, "utf8"));
      return send(res, 200, { success: true, count: services.length, data: services });
    } catch {
      return send(res, 500, { success: false, message: "Service data could not be loaded." });
    }
  }

  if (url.pathname === "/api/bookings" && req.method === "GET") {
    return send(res, 200, { success: true, count: bookings.length, data: bookings });
  }

  if (url.pathname === "/api/bookings" && req.method === "POST") {
    try {
      const input = await readBody(req);
      const required = ["name", "email", "phone", "service_id", "date", "time"];
      const missing = required.filter(key => !String(input[key] ?? "").trim());
      if (missing.length) return send(res, 400, { success: false, message: "Required fields are missing.", fields: missing });
      if (String(input.name).trim().length < 3) return send(res, 400, { success: false, message: "Name must contain at least 3 characters." });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email))) return send(res, 400, { success: false, message: "Enter a valid email address." });
      if (!/^[0-9]{10}$/.test(String(input.phone))) return send(res, 400, { success: false, message: "Phone must contain exactly 10 digits." });
      const services = JSON.parse(fs.readFileSync(SERVICES_FILE, "utf8"));
      const service = services.find(item => item.service_id === input.service_id);
      if (!service) return send(res, 400, { success: false, message: "Choose a service from the supplied service list." });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(input.date)) || input.date < new Date().toISOString().slice(0, 10))
        return send(res, 400, { success: false, message: "Choose today or a future date." });
      if (!["09:00", "11:00", "15:30"].includes(input.time)) return send(res, 400, { success: false, message: "Choose one of the supplied time slots." });

      const booking = {
        booking_id: `BOOKING-${String(bookings.length + 1).padStart(4, "0")}`,
        name: String(input.name).trim(), email: String(input.email).trim(),
        phone: String(input.phone).trim(), service_id: service.service_id,
        service_name: service.name, date: input.date, time: input.time,
        message: String(input.message || "").trim(),
        created_at: new Date().toISOString()
      };
      bookings.push(booking);
      return send(res, 201, { success: true, message: "Booking created in mock API.", data: booking });
    } catch (error) {
      return send(res, 400, { success: false, message: error.message || "Invalid request." });
    }
  }

  // Serve only files inside the responsive project folder.
  const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.resolve(ROOT, "." + requested);
  if (!filePath.startsWith(path.resolve(ROOT) + path.sep)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(filePath, (error, content) => {
    if (error) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": mime[path.extname(filePath)] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => console.log(`ServiceHub mock API running at http://localhost:${PORT}`));
