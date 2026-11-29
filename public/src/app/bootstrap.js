import { demoChats as seedChats } from "../features/chats/demo-data.js";
import { isBackendConfigured } from "../core/config.js";
import { listContacts, saveContact, deleteContact, toggleContactFavorite } from "../features/contacts/contact-store.js";
import { openSettings } from "../features/settings/settings-panel.js";
import { registerServiceWorker } from "./pwa.js";
import { installZoomGuard } from "./zoom-guard.js";

const $ = selector => document.querySelector(selector);
const STORAGE = { chats: "wapst-demo-chats-v1", favorites: "wapst-chat-favorites-v1" };
const readJSON = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key) || "null"); return value ?? fallback; }
  catch { return fallback; }
};
const clone = value => JSON.parse(JSON.stringify(value));
const chats = clone(seedChats).map(chat => ({ ...chat, unread: chat.id === "demo-2" }));
const persistedChats = readJSON(STORAGE.chats, null);
if (Array.isArray(persistedChats)) {
  for (const saved of persistedChats) {
    const current = chats.find(item => item.id === saved.id);
    if (current && Array.isArray(saved.messages)) {
      current.messages = saved.messages;
      current.preview = saved.preview ?? current.preview;
      current.time = saved.time ?? current.time;
    }
  }
}
const favorites = new Set(readJSON(STORAGE.favorites, ["demo-1"]));
let activeChatId = null;
let activeSection = "chats";
let activeFilter = "all";
let searchQuery = "";

const chatList = $("#chat-list");
const contactList = $("#contact-list");
const sidebar = $("#sidebar");
const messageArea = $("#message-area");
const messageList = $("#message-list");
const welcomePanel = $("#welcome-panel");
const composer = $("#composer");
const messageInput = $("#message-input");
const sendButton = $(".send-button");

function persistChats() {
  localStorage.setItem(STORAGE.chats, JSON.stringify(chats.map(({ id, messages, preview, time }) => ({ id, messages, preview, time }))));
  localStorage.setItem(STORAGE.favorites, JSON.stringify([...favorites]));
}
function formatTime(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}
function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() ?? "").join("") || "WA";
}
function safeText(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function currentChat() { return chats.find(chat => chat.id === activeChatId) ?? null; }

function renderChats() {
  chatList.replaceChildren();
  const filtered = chats.filter(chat => {
    const matchesQuery = chat.name.toLocaleLowerCase("id").includes(searchQuery);
    const matchesFilter = activeFilter === "all" ||
      (activeFilter === "unread" && chat.unread) ||
      (activeFilter === "favorites" && favorites.has(chat.id));
    return matchesQuery && matchesFilter;
  });
  if (!filtered.length) {
    chatList.append(safeText("p", "empty-state", "Tidak ada percakapan untuk filter ini."));
    return;
  }
  for (const chat of filtered) {
    const item = safeText("article", "chat-item" + (chat.id === activeChatId ? " is-selected" : ""));
    const main = safeText("button", "chat-item__main");
    main.type = "button";
    const avatar = safeText("span", "avatar avatar-" + (chat.color || "mint"), initials(chat.name));
    const content = safeText("span", "chat-item-content");
    const top = safeText("span", "chat-item-top");
    top.append(safeText("strong", "", chat.name), safeText("time", "", chat.time || ""));
    const preview = safeText("span", "chat-preview", chat.preview || "Belum ada pesan");
    content.append(top, preview);
    main.append(avatar, content);
    main.addEventListener("click", () => selectChat(chat.id));
    const meta = safeText("span", "chat-item__meta");
    if (chat.unread) meta.append(safeText("span", "unread-dot"));
    const favorite = safeText("button", "chat-item__favorite" + (favorites.has(chat.id) ? " is-favorite" : ""), favorites.has(chat.id) ? "★" : "☆");
    favorite.type = "button";
    favorite.setAttribute("aria-label", favorites.has(chat.id) ? "Hapus dari favorit" : "Tambahkan ke favorit");
    favorite.addEventListener("click", () => {
      favorites.has(chat.id) ? favorites.delete(chat.id) : favorites.add(chat.id);
      persistChats(); renderChats();
    });
    meta.append(favorite);
    item.append(main, meta);
    chatList.append(item);
  }
}

function renderContacts() {
  contactList.replaceChildren();
  const contacts = listContacts(searchQuery);
  if (!contacts.length) {
    contactList.append(safeText("p", "empty-state", "Kontak tidak ditemukan. Tambahkan kontak baru untuk memulai."));
    return;
  }
  for (const contact of contacts) {
    const item = safeText("article", "contact-item");
    const main = safeText("button", "contact-item__main");
    main.type = "button";
    main.append(safeText("strong", "", contact.name), safeText("span", "", contact.phone));
    main.addEventListener("click", () => openContactChat(contact));
    const actions = safeText("div", "contact-item__actions");
    const edit = safeText("button", "", "Edit");
    edit.type = "button"; edit.setAttribute("aria-label", "Edit " + contact.name);
    edit.addEventListener("click", () => showContactDialog(contact));
    const remove = safeText("button", "", "Hapus");
    remove.type = "button"; remove.setAttribute("aria-label", "Hapus " + contact.name);
    remove.addEventListener("click", () => {
      if (!window.confirm("Hapus kontak " + contact.name + " dari penyimpanan lokal?")) return;
      deleteContact(contact.id); renderContacts();
    });
    actions.append(edit, remove);
    item.append(main, actions);
    contactList.append(item);
  }
}

function renderMessages(chat) {
  messageList.replaceChildren();
  for (const message of chat.messages) {
    const bubble = safeText("article", "message-bubble " + (message.from === "me" ? "message-out" : "message-in"));
    bubble.append(safeText("p", "", message.text), safeText("time", "", message.time));
    messageList.append(bubble);
  }
  messageArea.scrollTop = messageArea.scrollHeight;
}
function selectChat(id) {
  const chat = chats.find(item => item.id === id);
  if (!chat) return;
  activeChatId = id;
  chat.unread = false;
  $("#active-name").textContent = chat.name;
  $("#active-avatar").textContent = initials(chat.name);
  $("#active-avatar").className = "avatar avatar-large avatar-" + (chat.color || "mint");
  $("#active-presence").textContent = "Preview lokal · " + (chat.phone || "kontak demo");
  welcomePanel.hidden = true;
  messageInput.disabled = false;
  sendButton.disabled = false;
  messageInput.placeholder = "Tulis pesan (simulasi lokal)";
  renderMessages(chat);
  renderChats();
  persistChats();
  sidebar.classList.add("is-hidden-mobile");
  $("#conversation").classList.add("has-active-chat");
}
function openContactChat(contact) {
  let chat = chats.find(item => item.phone && item.phone === contact.phone);
  if (!chat) {
    chat = {
      id: "local-" + contact.id,
      name: contact.name,
      phone: contact.phone,
      initials: initials(contact.name),
      color: "mint",
      preview: "Percakapan lokal baru",
      time: formatTime(),
      unread: false,
      messages: []
    };
    chats.unshift(chat);
    persistChats();
  }
  activeSection = "chats";
  setSection("chats");
  selectChat(chat.id);
}
function setSection(section) {
  activeSection = section;
  const isChats = section === "chats";
  $("#chat-list").hidden = !isChats;
  $("#chat-filters").hidden = !isChats;
  $("#contacts-view").hidden = isChats;
  $("#show-chats").setAttribute("aria-pressed", String(isChats));
  $("#show-contacts").setAttribute("aria-pressed", String(!isChats));
  $("#section-title").textContent = isChats ? "Percakapan" : "Kontak";
  $("#add-contact-button").hidden = isChats;
  $("#chat-search").placeholder = isChats ? "Cari percakapan" : "Cari nama atau nomor kontak";
  searchQuery = $("#chat-search").value.trim().toLocaleLowerCase("id");
  if (isChats) renderChats(); else renderContacts();
}
function showContactDialog(contact = null) {
  $("#contact-dialog")?.remove();
  const dialog = safeText("dialog", "contact-dialog");
  dialog.id = "contact-dialog";
  const header = safeText("header", "contact-dialog__header");
  header.append(safeText("strong", "", contact ? "Edit kontak" : "Tambah kontak"));
  const close = safeText("button", "icon-button", "×");
  close.type = "button"; close.setAttribute("aria-label", "Tutup");
  close.addEventListener("click", () => dialog.close());
  header.append(close);
  const form = safeText("form", "contact-form");
  form.method = "dialog";
  const fields = [
    ["name", "Nama", contact?.name ?? "", "text"],
    ["phone", "Nomor WhatsApp", contact?.phone ?? "", "tel"],
    ["email", "Email (opsional)", contact?.email ?? "", "email"]
  ];
  for (const [name, label, value, type] of fields) {
    const wrapper = safeText("label", "", label);
    const input = safeText("input");
    input.name = name; input.type = type; input.value = value; input.required = name !== "email";
    if (name === "phone") input.placeholder = "+628...";
    wrapper.append(input); form.append(wrapper);
  }
  const notesLabel = safeText("label", "", "Catatan (opsional)");
  const notes = safeText("textarea");
  notes.name = "notes"; notes.value = contact?.notes ?? "";
  notesLabel.append(notes); form.append(notesLabel);
  const actions = safeText("div", "contact-form__actions");
  const cancel = safeText("button", "contact-form__cancel", "Batal");
  cancel.type = "button"; cancel.addEventListener("click", () => dialog.close());
  const save = safeText("button", "contact-form__save", "Simpan kontak");
  save.type = "submit";
  actions.append(cancel, save); form.append(actions);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      saveContact({ ...data, id: contact?.id });
      dialog.close(); renderContacts();
    } catch (error) {
      window.alert(error.message);
    }
  });
  dialog.append(header, form);
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

$("#chat-search").addEventListener("input", event => {
  searchQuery = event.target.value.trim().toLocaleLowerCase("id");
  activeSection === "chats" ? renderChats() : renderContacts();
});
$("#show-chats").addEventListener("click", () => setSection("chats"));
$("#show-contacts").addEventListener("click", () => setSection("contacts"));
$("#chat-filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  for (const item of $("#chat-filters").querySelectorAll("[data-filter]")) {
    item.classList.toggle("is-active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
  }
  renderChats();
});
$("#add-contact-button").addEventListener("click", () => showContactDialog());
$("#back-button").addEventListener("click", () => {
  sidebar.classList.remove("is-hidden-mobile");
  $("#conversation").classList.remove("has-active-chat");
});
$("#theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("wapst-theme", next);
});
$("#settings-button").addEventListener("click", () => openSettings({ backendConfigured: isBackendConfigured }));
composer.addEventListener("submit", event => {
  event.preventDefault();
  const text = messageInput.value.trim();
  const chat = currentChat();
  if (!text || !chat) return;
  const message = { id: "local-" + Date.now(), from: "me", text, time: formatTime(), delivery: "local-only" };
  chat.messages.push(message);
  chat.preview = text;
  chat.time = message.time;
  messageInput.value = "";
  renderMessages(chat); renderChats(); persistChats();
  $("#local-message-notice").hidden = false;
});
const savedTheme = localStorage.getItem("wapst-theme");
if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
$("#connection-status").textContent = isBackendConfigured
  ? "Konfigurasi Supabase terdeteksi · API belum diaktifkan"
  : "Mode preview · Backend belum dikonfigurasi";
renderChats();
renderContacts();
setSection("chats");
registerServiceWorker();
installZoomGuard();
