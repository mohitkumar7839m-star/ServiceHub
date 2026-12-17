const DATA_URL = "data/services.json";

function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function validService(item) {
  return item && typeof item.service_id === "string" && item.service_id.trim() !== ""
    && typeof item.name === "string" && item.name.trim() !== ""
    && Number.isInteger(Number(item.duration_min)) && Number(item.duration_min) > 0
    && Number.isFinite(Number(item.price)) && Number(item.price) >= 0
    && typeof item.available_slot === "string" && item.available_slot.trim() !== "";
}

function serviceCard(item) {
  return `<article class="service-card">
    <div class="service-card-top"><span class="service-tag">Service option</span><span class="service-id">${escapeHTML(item.service_id)}</span></div>
    <h2>${escapeHTML(item.name)}</h2>
    <div class="service-meta">
      <div><span class="meta-label">Duration</span><span class="meta-value">${escapeHTML(item.duration_min)} min</span></div>
      <div><span class="meta-label">Price value</span><span class="meta-value">${escapeHTML(item.price)}</span></div>
      <div><span class="meta-label">Available slot</span><span class="meta-value">${escapeHTML(item.available_slot)}</span></div>
    </div>
  </article>`;
}

async function loadServices() {
  const list = document.querySelector("#service-list");
  if (!list) return;
  const count = document.querySelector("#result-count");
  const search = document.querySelector("#service-search");
  const slot = document.querySelector("#slot-filter");
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Could not load data (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      list.innerHTML = '<p class="notice">No service records are available.</p>';
      if (count) count.textContent = "0 services";
      return;
    }
    const invalidCount = data.filter(item => !validService(item)).length;
    const services = data.filter(validService);
    if (invalidCount > 0) console.warn(`${invalidCount} invalid service record(s) were not displayed.`);
    function render() {
      const query = (search?.value || "").trim().toLowerCase();
      const selectedSlot = slot?.value || "";
      const filtered = services.filter(item =>
        (`${item.name} ${item.service_id}`).toLowerCase().includes(query)
        && (!selectedSlot || item.available_slot === selectedSlot)
      );
      list.innerHTML = filtered.length
        ? filtered.map(serviceCard).join("")
        : '<p class="notice">No matching services. Try another search or slot.</p>';
      list.setAttribute("aria-busy", "false");
      if (count) count.textContent = `${filtered.length} of ${services.length} services shown`;
    }
    search?.addEventListener("input", render);
    slot?.addEventListener("change", render);
    render();
  } catch (error) {
    list.innerHTML = '<p class="notice">Service data could not be loaded. Run this project with a local development server and try again.</p>';
    list.setAttribute("aria-busy", "false");
    if (count) count.textContent = "Data unavailable";
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  loadServices();
});
