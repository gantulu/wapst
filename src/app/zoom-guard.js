export function installZoomGuard() {
  const overlay=document.querySelector("#zoom-guard"); if(!overlay) return;
  const show=()=>{overlay.classList.add("is-visible");overlay.setAttribute("aria-hidden","false");};
  const hide=()=>{overlay.classList.remove("is-visible");overlay.setAttribute("aria-hidden","true");};
  document.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey)e.preventDefault();},{passive:false});
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&["+","-","=","0"].includes(e.key))e.preventDefault();});
  document.addEventListener("touchstart",e=>{if(e.touches.length>1)e.preventDefault();},{passive:false});
  let baseline=window.visualViewport?.scale??1;
  const check=()=>{const scale=window.visualViewport?.scale??1;if(scale>baseline*1.02)show();else hide();};
  window.visualViewport?.addEventListener("resize",check);
  window.addEventListener("pageshow",()=>{baseline=window.visualViewport?.scale??1;hide();});
}
