// Replace with the deployed CHARVI Master Admin URL (no trailing slash).
const API_BASE = (document.getElementById("api-base")?.value || localStorage.getItem("charvi_api_base") || "https://YOUR-CHARVI-ADMIN.onrender.com").trim().replace(/\/$/, "");
const deviceInput = document.getElementById("device");
const codeInput = document.getElementById("code");
const out = document.getElementById("result");
const saved = localStorage.getItem("charvi_device_id");
const apiField = document.getElementById("api-base");
if (apiField) apiField.value = localStorage.getItem("charvi_api_base") || "https://YOUR-CHARVI-ADMIN.onrender.com";
apiField?.addEventListener("change", () => localStorage.setItem("charvi_api_base", apiField.value.trim().replace(/\/$/, "")));
if (saved && deviceInput) deviceInput.value = saved;
if (deviceInput && !deviceInput.value) {
  const generated = "web-" + (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2));
  deviceInput.value = generated;
}
document.getElementById("activate").onclick = async () => {
 const device_id=deviceInput.value.trim();
 const code=codeInput.value.trim();
 if(!device_id||!code){out.textContent="Device ID ও কোড দিন।";return;}
 out.textContent="সংযোগ হচ্ছে…";
 try{
  const base=(apiField?.value || API_BASE).trim().replace(/\/$/, "");
  localStorage.setItem("charvi_api_base",base);
  const r=await fetch(base+"/api/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({device_id,code,device_name:navigator.userAgent.slice(0,100)})});
  const d=await r.json();
  if(!r.ok) throw new Error(d.detail||"Activation failed");
  localStorage.setItem("charvi_device_id",device_id);
  // Browser activation token is session-only; Android app should activate inside the app.
  out.textContent=d.message||"Activation successful";
 }catch(e){out.textContent="সমস্যা: "+e.message+" — API_BASE URL যাচাই করুন।";}
};
