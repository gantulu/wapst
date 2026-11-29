const STORAGE_KEY = "wapst-contacts-v1";
const makeId = () => globalThis.crypto?.randomUUID?.() ?? `contact-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const defaults = [
  { id: "contact-1", name: "Nadia Putri", phone: "+628123456701", email: "", notes: "Pelanggan demo", favorite: true },
  { id: "contact-2", name: "Raka Pratama", phone: "+628123456702", email: "", notes: "", favorite: false },
  { id: "contact-3", name: "Dina Amelia", phone: "+628123456703", email: "", notes: "", favorite: false }
];

function readStored() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return Array.isArray(value) ? value : defaults.map(item => ({ ...item }));
  } catch {
    return defaults.map(item => ({ ...item }));
  }
}

let contacts = readStored();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function listContacts(query = "") {
  const normalized = query.trim().toLocaleLowerCase("id");
  return contacts
    .filter(contact => !normalized || [contact.name, contact.phone, contact.email].some(value => value?.toLocaleLowerCase("id").includes(normalized)))
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
}

export function getContact(id) {
  return contacts.find(contact => contact.id === id) ?? null;
}

export function saveContact(input) {
  const name = String(input.name ?? "").trim();
  const phone = String(input.phone ?? "").trim();
  if (!name || !phone) throw new Error("Nama dan nomor telepon wajib diisi.");
  const duplicate = contacts.find(item => item.phone === phone && item.id !== input.id);
  if (duplicate) throw new Error("Nomor telepon sudah digunakan kontak lain.");

  const existing = input.id ? getContact(input.id) : null;
  const record = {
    id: existing?.id ?? makeId(),
    name,
    phone,
    email: String(input.email ?? "").trim(),
    notes: String(input.notes ?? "").trim(),
    favorite: Boolean(existing?.favorite)
  };
  contacts = existing
    ? contacts.map(item => item.id === existing.id ? record : item)
    : [...contacts, record];
  persist();
  return record;
}

export function deleteContact(id) {
  const exists = contacts.some(item => item.id === id);
  if (!exists) return false;
  contacts = contacts.filter(item => item.id !== id);
  persist();
  return true;
}

export function toggleContactFavorite(id) {
  const contact = getContact(id);
  if (!contact) return null;
  contact.favorite = !contact.favorite;
  persist();
  return contact;
}
