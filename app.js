// --- Mobile nav toggle ---
const toggle = document.querySelector('.nav__toggle');
const links  = document.querySelector('.nav__links');
const cta    = document.querySelector('.nav__cta');
if (toggle){
  toggle.addEventListener('click', ()=>{
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    links.style.display = !open ? 'flex' : '';
    cta.style.display   = !open ? 'flex' : '';
    links.style.flexDirection = cta.style.flexDirection = 'column';
    links.style.gap = cta.style.gap = '12px';
    links.style.marginTop = '10px';
  });
}

// --- Reveal on scroll ---
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('reveal');
      observer.unobserve(e.target);
    }
  })
},{threshold:0.2});

document.querySelectorAll('.card, .product, .impact__text, .impact__media, .quote').forEach(el=>{
  el.classList.add('will-reveal');
  observer.observe(el);
});

// Inject reveal styles
const style = document.createElement('style');
style.textContent = `.will-reveal{opacity:0;transform:translateY(18px);transition:.6s ease}
.reveal{opacity:1;transform:none}`;
document.head.appendChild(style);

// Footer year
const yearEl = document.getElementById('year');
if(yearEl){ yearEl.textContent = String(new Date().getFullYear()); }

// --- Telegram notify on signup ---
const formEl = document.getElementById('signup-form');
if (formEl) {
  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('email');
    const email = emailInput && emailInput.value ? emailInput.value.trim() : '';

    // ⚠️ Եթե հրապարակում ես, պահիր token-ը server-side
    const BOT_TOKEN = "8401325440:AAG5aJiynJp6k3ObIVsqzbTJeakHyTB4BC4";
    const CHAT_ID   = "1232449124"; // քո իրական chat_id

    const text = `📩 Նոր գրանցում!\n👉 Email: ${email || '⚠️ դատարկ'}\n🕒 Ժամանակ: ${new Date().toLocaleString()}`;

    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text })
      });

      if (!res.ok) {
        const err = await res.json().catch(()=>({description: res.statusText}));
        alert("❌ Telegram error: " + err.description);
        console.error("Telegram error:", err);
        return;
      }

      alert("Շնորհակալություն, գրանցումն ընդունված է ✅");
      formEl.reset();
    } catch (err) {
      console.error("Fetch error:", err);
      alert("❌ Չհաջողվեց կապվել Telegram-ի հետ");
    }
  });
}
const toggleBtn = document.querySelector('.nav__toggle');
const linksss = document.querySelector('.nav__links');
const ctadd = document.querySelector('.nav__cta');

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!expanded));
    
    linksss.classList.toggle('active');
    ctadd.classList.toggle('active');
  });
}
// Փոքր ఇంటերակցիա՝ "Ավելացնել" սեղմելիս ցույց տա alert
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const name  = btn.dataset.name || 'Ապրանք';
    const price = btn.dataset.price || '';
    alert(`Ավելացված է զամբյուղ՝ ${name} (${price}֏)`);
  });
});
