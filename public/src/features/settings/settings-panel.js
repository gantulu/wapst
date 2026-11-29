const create = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("wapst-theme", theme);
}

export function openSettings({ backendConfigured = false } = {}) {
  document.querySelector("#settings-dialog")?.remove();
  const dialog = create("dialog", "settings-dialog");
  dialog.id = "settings-dialog";
  const header = create("header", "settings-dialog__header");
  header.append(create("div", "", "Pengaturan"));
  const close = create("button", "icon-button", "×");
  close.type = "button";
  close.setAttribute("aria-label", "Tutup pengaturan");
  close.addEventListener("click", () => dialog.close());
  header.append(close);

  const content = create("div", "settings-dialog__content");
  const appearance = create("section", "settings-card");
  appearance.append(create("h2", "", "Tampilan"));
  appearance.append(create("p", "", "Pilih tema aplikasi. Preferensi disimpan pada perangkat ini."));
  const themeActions = create("div", "settings-theme-actions");
  for (const [theme, label] of [["light", "Terang"], ["dark", "Gelap"]]) {
    const button = create("button", "settings-theme-button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(document.documentElement.dataset.theme === theme));
    button.addEventListener("click", () => {
      applyTheme(theme);
      for (const item of themeActions.querySelectorAll("button")) {
        item.setAttribute("aria-pressed", String(item === button));
      }
    });
    themeActions.append(button);
  }
  appearance.append(themeActions);
  content.append(appearance);

  const status = create("section", "settings-card");
  status.append(create("h2", "", "Koneksi backend"));
  status.append(create("span", backendConfigured ? "settings-status is-configured" : "settings-status", backendConfigured ? "Konfigurasi Supabase terdeteksi" : "Belum dikonfigurasi"));
  status.append(create("p", "", backendConfigured
    ? "Konfigurasi publik tersedia. Endpoint dan otorisasi operator belum otomatis dianggap siap."
    : "Supabase URL dan publishable key belum tersedia. Integrasi data dan pengiriman belum diaktifkan."));
  content.append(status);

  const preview = create("section", "settings-card");
  preview.append(create("h2", "", "Data preview lokal"));
  preview.append(create("p", "", "Kontak, favorit, dan pesan simulasi disimpan di localStorage browser ini. Data ini bukan data WhatsApp aktual dan tidak tersinkron ke server."));
  const reset = create("button", "settings-reset-button", "Hapus data preview lokal");
  reset.type = "button";
  reset.addEventListener("click", () => {
    if (!window.confirm("Hapus pesan demo, kontak lokal, dan preferensi favorit dari perangkat ini?")) return;
    for (const key of ["wapst-demo-chats-v1", "wapst-chat-favorites-v1", "wapst-contacts-v1"]) localStorage.removeItem(key);
    window.location.reload();
  });
  preview.append(reset);
  content.append(preview);

  const security = create("section", "settings-card");
  security.append(create("h2", "", "Keamanan"));
  security.append(create("p", "", "Meta Access Token, App Secret, service-role key, dan kredensial privat wajib disimpan sebagai secret di backend. Jangan memasukkannya ke halaman web, localStorage, atau repository."));
  content.append(security);

  const docs = create("section", "settings-card");
  docs.append(create("h2", "", "Dokumentasi"));
  const links = [
    ["Meta WhatsApp Cloud API", "https://developers.facebook.com/documentation/business-messaging/whatsapp/"],
    ["Supabase Edge Functions", "https://supabase.com/docs/guides/functions"],
    ["WAPST repository", "https://github.com/gantulu/wapst"]
  ];
  for (const [label, href] of links) {
    const link = create("a", "settings-link", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    docs.append(link);
  }
  content.append(docs);

  dialog.append(header, content);
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
