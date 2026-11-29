import { demoChats } from "../features/chats/demo-data.js";
import { isBackendConfigured } from "../core/config.js";
import { openSettings } from "../features/settings/settings-panel.js";
import { registerServiceWorker } from "./pwa.js";
import { installZoomGuard } from "./zoom-guard.js";
const $ = (selector) => document.querySelector(selector);
const chatList = $("#chat-list"), messageList = $("#message-list"), messageArea = $("#message-area");
const welcomePanel = $("#welcome-panel"), sidebar = $("#sidebar");
let activeChatId = null;
function renderChats(filter = "") {
  const query = filter.trim().toLocaleLowerCase("id");
  chatList.replaceChildren();
  const chats = demoChats.filter(chat => chat.name.toLocaleLowerCase("id").includes(query));
  chats.forEach(chat => {
    const button = document.createElement("button");
    button.type = "button"; button.className = `chat-item${chat.id === activeChatId ? " is-selected" : ""}`;
    const avatar = document.createElement("span"); avatar.className = `avatar avatar-${chat.color}`; avatar.textContent = chat.initials;
    const content = document.createElement("span"); content.className = "chat-item-content";
    const top = document.createElement("span"); top.className = "chat-item-top";
    const name = document.createElement("strong"); name.textContent = chat.name;
    const time = document.createElement("time"); time.textContent = chat.time;
    const preview = document.createElement("span"); preview.className = "chat-preview"; preview.textContent = chat.preview;
    top.append(name,time); content.append(top,preview); button.append(avatar,content);
    button.addEventListener("click", () => selectChat(chat.id)); chatList.append(button);
  });
  if (!chats.length) { const empty=document.createElement("p"); empty.className="list-empty"; empty.textContent="Tidak ada percakapan yang cocok."; chatList.append(empty); }
}
function renderMessages(chat) {
  messageList.replaceChildren();
  chat.messages.forEach(message => {
    const bubble=document.createElement("article"); bubble.className=`message-bubble ${message.from === "me" ? "message-out" : "message-in"}`;
    const body=document.createElement("p"); body.textContent=message.text;
    const time=document.createElement("time"); time.textContent=message.time;
    bubble.append(body,time); messageList.append(bubble);
  });
  messageArea.scrollTop=messageArea.scrollHeight;
}
function selectChat(id) {
  const chat=demoChats.find(item=>item.id===id); if(!chat) return;
  activeChatId=id; $("#active-name").textContent=chat.name;
  $("#active-avatar").textContent=chat.initials; $("#active-avatar").className=`avatar avatar-large avatar-${chat.color}`;
  $("#active-presence").textContent="Data contoh · bukan koneksi WhatsApp";
  welcomePanel.hidden=true; renderMessages(chat); renderChats($("#chat-search").value);
  sidebar.classList.add("is-hidden-mobile"); $("#conversation").classList.add("has-active-chat");
}
$("#chat-search").addEventListener("input", e=>renderChats(e.target.value));
$("#back-button").addEventListener("click",()=>{sidebar.classList.remove("is-hidden-mobile");$("#conversation").classList.remove("has-active-chat");});
$("#theme-toggle").addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.dataset.theme=next; localStorage.setItem("wapst-theme",next);
});
$("#settings-button").addEventListener("click",()=>openSettings({ backendConfigured: isBackendConfigured }));
$("#composer").addEventListener("submit",e=>e.preventDefault());
const savedTheme=localStorage.getItem("wapst-theme");
if(savedTheme==="light"||savedTheme==="dark") document.documentElement.dataset.theme=savedTheme;
$("#connection-status").textContent=isBackendConfigured?"Konfigurasi Supabase terdeteksi · API belum diaktifkan":"Mode preview · Backend belum dikonfigurasi";
renderChats(); registerServiceWorker(); installZoomGuard();
