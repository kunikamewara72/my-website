// Studio contact details live here only. Leave a field empty to hide it on the site.
export const STUDIO = {
  phoneDisplay: "+91 89520 27373",
  phoneTel: "+918952027373",
  whatsapp: "918952027373",
  email: "info@grihumearthystudio.com",
  addressLines: ["Udaipur, Rajasthan", "India"],
  instagramUrl: "",
  instagramHandle: "",
  hours: "",
  googleProfileUrl: "",
};

export const BUDGETS = [
  { id: "any", label: "Any budget", min: 0, max: Infinity },
  { id: "under-25k", label: "Under ₹25,000", min: 0, max: 24999 },
  { id: "25k-40k", label: "₹25,000 – ₹40,000", min: 25000, max: 40000 },
  { id: "above-40k", label: "Above ₹40,000", min: 40001, max: Infinity },
];

export const inBudget = (painting, budgetId) => {
  const budget = BUDGETS.find((b) => b.id === budgetId);
  return painting.price >= budget.min && painting.price <= budget.max;
};

export const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

const waLink = (text) => `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`;

export const paintingWhatsApp = (p) => waLink(`Hello Rachivyora, I am interested in this painting:\n\n*${p.title}* by ${p.artist}\nPrice: ${formatPrice(p.price)}\nSize: ${p.size} · ${p.medium}\n\n${p.status === "sold" ? "I see it is sold. Do you have a similar piece or can one be commissioned?" : "Is it available?"}`);

export const paintingUrl = (p) => `${window.location.origin}/collection/${p.slug}`;

export const paintingShareWhatsApp = (p) => `https://wa.me/?text=${encodeURIComponent(`${p.title} by ${p.artist} — ${formatPrice(p.price)}\nRachivyora, Udaipur\n${paintingUrl(p)}`)}`;

export const wishlistWhatsApp = (list) => waLink(`Hello Rachivyora, I am interested in these paintings:\n\n${list.map((p, i) => `${i + 1}. *${p.title}* by ${p.artist} — ${formatPrice(p.price)}`).join("\n")}\n\nTotal: ${formatPrice(list.reduce((sum, p) => sum + p.price, 0))}\n\nAre they available?`);

export const eventWhatsApp = (e) => waLink(`Hello Rachivyora, I would like to reserve a place for "${e.title}" (${e.type}) on ${formatDate(e.date)}, ${e.time}.`);

export const generalWhatsApp = () => waLink("Hello Rachivyora, I would like to know more about your paintings.");

export const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const dateParts = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return [String(d.getDate()).padStart(2, "0"), d.toLocaleDateString("en-IN", { month: "short" }).toUpperCase()];
};
