/* Populates shared header, footer, and contact placeholders on legal pages */
async function loadLegalShared(){
  const res = await fetch('content.json', { cache: 'no-store' });
  const c = await res.json();
  const telHref = `tel:+91${c.site.phone}`;
  const waHref = `https://wa.me/${c.site.whatsapp}?text=${encodeURIComponent('Hi ' + c.site.ownerName + ', I have a question.')}`;

  document.querySelectorAll('.js-tel').forEach(el=> el.href = telHref);
  document.querySelectorAll('.js-tel-text').forEach(el=> el.textContent = c.site.phone);
  document.querySelectorAll('.js-wa, #floatWa').forEach(el=> el.href = waHref);
  document.querySelectorAll('.js-email').forEach(el=> el.href = `mailto:${c.site.email}`);
  document.querySelectorAll('.js-brand-text').forEach(el=> el.textContent = c.site.logoText);
  document.querySelectorAll('.js-favicon').forEach(el=> el.textContent = c.site.favicon);

  document.getElementById('topbar').innerHTML = `
    <div class="container" style="justify-content:flex-end;">
      <a href="${waHref}" target="_blank" rel="noopener">💬 Chat on WhatsApp</a>
    </div>`;

  const disclaimerEl = document.getElementById('disclaimerText');
  if(disclaimerEl) disclaimerEl.textContent = c.legal.disclaimer;

  document.getElementById('footer').innerHTML = `
    <div class="container">
      <div class="footer-bottom" style="border-top:none;">
        <span>${c.footer.copyrightText}</span>
        <span><a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp; <a href="terms.html">Terms</a> &nbsp;·&nbsp; <a href="disclaimer.html">Disclaimer</a> &nbsp;·&nbsp; <a href="index.html">Home</a></span>
      </div>
    </div>`;
}

function initTheme(){
  const saved = localStorage.getItem('sm-theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  const setIcon = ()=>{ btn.textContent = document.documentElement.getAttribute('data-theme')==='dark' ? '☀️' : '🌙'; };
  setIcon();
  btn.addEventListener('click', ()=>{
    const cur = document.documentElement.getAttribute('data-theme')==='dark' ? '' : 'dark';
    if(cur){ document.documentElement.setAttribute('data-theme','dark'); } else { document.documentElement.removeAttribute('data-theme'); }
    localStorage.setItem('sm-theme', cur);
    setIcon();
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  loadLegalShared();
});
