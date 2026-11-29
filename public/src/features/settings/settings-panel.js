const create = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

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
  const status = create("section", "settings-card");
  status.append(create("h2", "", "Koneksi backend"));
  const indicator = create("span", backendConfigured ? "settings-status is-configured" : "settings-status", backendConfigured ? "Konfigurasi Supabase terdeteksi" : "Belum dikonfigurasi");
  status.append(indicator);
  status.append(create("p", "", backendConfigured
    ? "Konfigurasi publik tersedia. Endpoint dan otorisasi operator belum otomatis dianggap siap."
    : "Tambahkan Supabase URL dan publishable key pada konfigurasi frontend setelah project dan kebijakan akses disiapkan."));
  content.append(status);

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
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}
