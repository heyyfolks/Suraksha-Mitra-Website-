/* Suraksha Mitra Insurance Services — main.js
   Fetches content.json and renders the entire site.
   Edit content visually via /admin — never edit this file to change text. */

const ICONS = {
  shield: '<path d="M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M12 21s-7.5-4.6-10-9.3C.5 8.4 2.3 5 5.8 5c2 0 3.4 1 4.2 2.2C10.8 6 12.2 5 14.2 5c3.5 0 5.3 3.4 3.8 6.7C19.5 16.4 12 21 12 21Z"/>',
  medical: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 8v8M8 12h8"/>',
  hospital: '<path d="M3 21V7l9-4 9 4v14"/><path d="M9 21v-6h6v6M9 10h.01M15 10h.01M12 8v.01"/>',
  term: '<path d="M12 2 3 7v6c0 5 4 9.7 9 11 5-1.3 9-6 9-11V7l-9-5Z"/><path d="M9 12h6"/>',
  child: '<circle cx="12" cy="7" r="3"/><path d="M6 21c0-3.9 2.7-7 6-7s6 3.1 6 7"/>',
  pension: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  retire: '<path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-6h6v6"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 9 8h4l3 5.5M9 8 7 5H5"/>',
  car: '<path d="M3 13 5 7h14l2 6"/><rect x="2" y="13" width="20" height="6" rx="2"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  truck: '<rect x="1" y="7" width="14" height="10" rx="1"/><path d="M15 10h4l3 3v4h-7z"/><circle cx="6" cy="19" r="1.6"/><circle cx="18" cy="19" r="1.6"/>',
  travel: '<path d="M2 16.5 22 8l-5.5 12-2.5-6-6-3.5Z"/>',
  accident: '<path d="M12 2 3 7v6c0 5 4 9.7 9 11 5-1.3 9-6 9-11V7l-9-5Z"/><path d="M12 8v5m0 3h.01"/>',
  invest: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
  tax: '<path d="M4 4h16v16H4z"/><path d="m9 15 6-6M9 9h.01M15 15h.01"/>',
  bolt: '<path d="m13 2-9 12h6l-1 8 9-12h-6l1-8Z"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 9h18M12 9c-2-4-8-4-8 0h8Zm0 0c2-4 8-4 8 0h-8Z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  doc: '<path d="M6 2h9l5 5v15H6Z"/><path d="M15 2v5h5M9 13h6M9 17h6M9 9h2"/>',
  check: '<path d="m5 13 4 4L19 7"/>',
  phone: '<path d="M4 4h4l2 6-3 2c1 3 3.5 5.5 6.5 6.5l2-3 6 2v4a2 2 0 0 1-2 2C10 21 3 14 3 4a2 2 0 0 1 2-2Z"/>',
  whatsapp: '<path d="M20 12a8 8 0 1 1-15.3-3.3L3 21l6.5-1.6A8 8 0 0 1 20 12Z"/><path d="M8.5 9.5c0 3.5 2.9 6.5 6.4 6.5.7 0 1.1-.6.9-1.2l-.4-1.1a.8.8 0 0 0-.9-.5l-1 .2c-.9-.5-1.7-1.3-2.2-2.2l.2-1a.8.8 0 0 0-.5-.9l-1.1-.4c-.6-.2-1.2.2-1.2.9Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pin: '<path d="M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  fb: '<path d="M14 9h3V6h-3c-2 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
  li: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 9v8M7 6.5v.01M11 17V9m0 3.5c0-2 1.8-3.5 3.5-3.5 2 0 3.5 1.5 3.5 3.7V17"/>',
  yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 6 3-6 3Z"/>',
  shieldcheck: '<path d="M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
};

function icon(name, cls='icon-20'){
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.shield}</svg>`;
}

function waLink(number, message){
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

let CONTENT = null;

async function loadContent(){
  try {
    const res = await fetch('./content.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Unable to load site content: HTTP ' + res.status);
    CONTENT = await res.json();
    render(CONTENT);
  } catch (error) {
    console.error('Suraksha Mitra content load failed:', error);
    document.body.classList.add('content-load-error');
    const hero = document.getElementById('hero');
    if (hero) hero.innerHTML = '<div class="container"><div class="hero-copy"><span class="eyebrow">SURAKSHA MITRA · MANDAWALI, DELHI</span><h1>Insurance guidance you can understand.</h1><p>We are refreshing the website. Please call or WhatsApp the advisor for assistance.</p><a class="btn btn-gold btn-lg" href="tel:+917042664104">Call the advisor</a></div></div>';
  }
}

function render(c){
  document.title = `${c.site.businessName} | ${c.hero.eyebrow}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', c.site.metaDescription);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', c.site.businessName);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', c.site.metaDescription);

  const telHref = `tel:+91${c.site.phone}`;
  const waHref = waLink(c.site.whatsapp, `Hi ${c.site.ownerName}, I would like to discuss insurance options from ${c.site.businessName}.`);

  document.querySelectorAll('.js-tel').forEach(el=> el.href = telHref);
  document.querySelectorAll('.js-tel-text').forEach(el=> el.textContent = c.site.phone);
  document.querySelectorAll('.js-wa').forEach(el=> el.href = waHref);
  document.querySelectorAll('.js-email').forEach(el=> el.href = `mailto:${c.site.email}`);
  document.querySelectorAll('.js-brand-text').forEach(el=> el.textContent = c.site.logoText);
  document.querySelectorAll('.js-favicon').forEach(el=> el.textContent = c.site.favicon);

  // topbar
  document.getElementById('topbar').innerHTML = `
    <div class="container">
      <div class="topbar-left">
        <a href="${telHref}">${icon('phone','icon-16')} +91 ${c.site.phone}</a>
        <a href="mailto:${c.site.email}">${icon('mail','icon-16')} ${c.site.email}</a>
      </div>
      <a href="${waHref}" target="_blank" rel="noopener">${icon('whatsapp','icon-16')} Chat on WhatsApp</a>
    </div>`;

  // hero
  document.getElementById('hero').innerHTML = `
    <div class="container">
      <div class="hero-copy reveal in">
        <span class="eyebrow">${icon('shieldcheck','icon-16')} ${c.hero.eyebrow}</span>
        <h1>${c.hero.headline}</h1>
        <p class="sub">${c.hero.subheadline}</p>
        <div class="hero-trustline"><span>${c.hero.trustLine}</span></div>
        <div class="hero-ctas">
          <a href="${telHref}" class="btn btn-gold btn-lg">${icon('phone')} ${c.hero.primaryButtonText}</a>
          <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-lg">${icon('whatsapp')} ${c.hero.whatsappButtonText}</a>
          <a href="#callback" class="btn btn-outline btn-lg" style="border-color:rgba(255,255,255,.3); color:#fff;">${c.hero.consultButtonText}</a>
        </div>
        <div class="hero-badges">
          <span class="hero-badge">${icon('check')} ${c.hero.badge1}</span>
          <span class="hero-badge">${icon('check')} ${c.hero.badge2}</span>
          <span class="hero-badge">${icon('check')} ${c.hero.badge3}</span>
        </div>
      </div>
      <div class="hero-visual reveal in">
        <div class="hero-photo-card advisor-portrait-panel">
          <img src="${c.hero.heroImage}" alt="Manoj Kumar Srivastava, insurance advisor" loading="eager">
          <div class="portrait-caption"><strong>Manoj Kumar Srivastava</strong><span>Insurance Advisor · Mandawali, Delhi</span></div>
        </div>
        <div class="hero-float-top">${icon('badge','icon-16')} Personal Guidance</div>
        <div class="hero-float-card">
          <div class="ic">${icon('check')}</div>
          <div><strong>15 years</strong><span>Insurance experience</span></div>
        </div>
      </div>
    </div>`;

  // trust strip
  document.getElementById('trustStrip').innerHTML = `
    <div class="container">
      <div class="trust-strip-item">${icon('shieldcheck')} LIC</div>
      <div class="trust-strip-item">${icon('heart')} TATA AIG Health &amp; General Insurance</div>
      <div class="trust-strip-item">${icon('medical')} Star Health</div>
      <div class="trust-strip-item">${icon('person')} 15 years' experience</div>
    </div>`;

  // urgency
  document.getElementById('urgency').innerHTML = `
    <div class="container">
      <h2>${c.urgency.headline}</h2>
      <p style="margin-left:auto;margin-right:auto;">${c.urgency.subtext}</p>
      <a href="#callback" class="btn btn-navy btn-lg">${c.urgency.buttonText}</a>
    </div>`;

  // categories
  document.getElementById('categories').innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Our Plans</span>
        <h2>${c.categories.sectionTitle}</h2>
        <p>${c.categories.sectionSubtitle}</p>
      </div>
      <div class="cat-grid">
        ${c.categories.items.map(it=>`
          <div class="cat-card reveal">
            <div class="cat-icon">${icon(it.icon)}</div>
            <h3>${it.title}</h3>
            <p>${it.desc}</p>
            <a href="${waLink(c.site.whatsapp, `Hi ${c.about.signatureName}, I would like to know more about ${it.title}. Please guide me on suitable options.`)}" target="_blank" rel="noopener" class="learn">Ask about this ${icon('phone','icon-16')}</a>
          </div>`).join('')}
      </div>
    </div>`;

  // benefits
  document.getElementById('benefits').innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Why Us</span>
        <h2>${c.benefits.sectionTitle}</h2>
        <p>${c.benefits.sectionSubtitle}</p>
      </div>
      <div class="benefit-grid">
        ${c.benefits.items.map(it=>`
          <div class="benefit-item reveal">
            <div class="benefit-ic">${icon(it.icon)}</div>
            <h3>${it.title}</h3>
            <p>${it.desc}</p>
          </div>`).join('')}
      </div>
    </div>`;

  // stats
  document.getElementById('stats').innerHTML = `
    <div class="container stats-grid">
      <div class="reveal"><div class="stat-num">${c.stats.stat1Number}</div><div class="stat-label">${c.stats.stat1Label}</div></div>
      <div class="reveal"><div class="stat-num">${c.stats.stat2Number}</div><div class="stat-label">${c.stats.stat2Label}</div></div>
      <div class="reveal"><div class="stat-num">${c.stats.stat3Number}</div><div class="stat-label">${c.stats.stat3Label}</div></div>
      <div class="reveal"><div class="stat-num">${c.stats.stat4Number}</div><div class="stat-label">${c.stats.stat4Label}</div></div>
    </div>`;

  // claim assistance
  document.getElementById('claim').innerHTML = `
    <div class="container">
      <div class="reveal">
        <span class="eyebrow">Claim Support</span>
        <h2>${c.claimAssistance.headline}</h2>
        <p style="color:var(--text-soft);margin-top:10px;">${c.claimAssistance.subtext}</p>
        <div class="claim-points">
          <div class="claim-point"><span class="tick">${icon('check','icon-16')}</span><span>${c.claimAssistance.point1}</span></div>
          <div class="claim-point"><span class="tick">${icon('check','icon-16')}</span><span>${c.claimAssistance.point2}</span></div>
          <div class="claim-point"><span class="tick">${icon('check','icon-16')}</span><span>${c.claimAssistance.point3}</span></div>
        </div>
        <a href="${telHref}" class="btn btn-navy btn-lg" style="margin-top:28px;">${icon('phone')} Talk to Us About Your Claim</a>
      </div>
      <div class="claim-image claim-note-panel reveal"><div class="claim-note-icon">${icon('shieldcheck','icon-20')}</div><h3>Understand your policy. Know the process.</h3><p>Keep your policy schedule, wording and insurer contact details accessible. Ask us for guidance on the next step.</p></div>
    </div>`;

  // Customer feedback — no invented reviews or ratings
  document.getElementById('testimonials').innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Customer Feedback</span>
        <h2>${c.testimonials.sectionTitle}</h2>
        <p>${c.testimonials.sectionSubtitle}</p>
      </div>
      <div class="feedback-honesty reveal">
        <div class="feedback-mark">${icon('heart')}</div>
        <div><strong>Your experience matters.</strong><p>We are inviting customers to share genuine feedback. No customer names, ratings or testimonials are displayed here unless they are real and shared with permission.</p></div>
        <a class="btn btn-outline" href="${waHref}" target="_blank" rel="noopener">Share feedback</a>
      </div>
    </div>`;

  // about
  document.getElementById('about').innerHTML = `
    <div class="container">
      <div class="about-photo advisor-about-panel reveal">
        <img src="${c.hero.heroImage}" alt="Manoj Kumar Srivastava, insurance advisor" loading="lazy">
        <div class="advisor-about-caption"><strong>${c.about.signatureName}</strong><span>Insurance Advisor · Mandawali, Delhi</span></div>
      </div>
      <div class="reveal">
        <span class="eyebrow">About Us</span>
        <h2>${c.about.sectionTitle}</h2>
        <p style="color:var(--text-soft);margin-top:14px;">${c.about.text}</p>
        <div class="about-sign">
          <span class="line"></span>
          <div><strong>${c.about.signatureName}</strong><span>${c.about.signatureRole}</span></div>
        </div>
        <p class="credential-note">LIC Agent Code: <strong>${c.site.agentCode}</strong></p>
      </div>
    </div>`;

  // faq
  document.getElementById('faq').innerHTML = `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">FAQ</span>
        <h2>${c.faq.sectionTitle}</h2>
      </div>
      <div class="faq-list">
        ${c.faq.items.map((f,i)=>`
          <div class="faq-item" data-i="${i}">
            <div class="faq-q">${f.q}<span class="plus">+</span></div>
            <div class="faq-a"><p>${f.a}</p></div>
          </div>`).join('')}
      </div>
    </div>`;
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click', ()=> q.parentElement.classList.toggle('open'));
  });

  // FAQ schema
  const faqSchema = {
    "@context":"https://schema.org","@type":"FAQPage",
    "mainEntity": c.faq.items.map(f=>({
      "@type":"Question","name":f.q,
      "acceptedAnswer":{"@type":"Answer","text":f.a}
    }))
  };
  let faqScript = document.getElementById('faqSchema');
  if(!faqScript){ faqScript = document.createElement('script'); faqScript.type='application/ld+json'; faqScript.id='faqSchema'; document.head.appendChild(faqScript); }
  faqScript.textContent = JSON.stringify(faqSchema);

  // local business schema
  const bizSchema = {
    "@context":"https://schema.org","@type":"InsuranceAgency",
    "name": c.site.businessName,
    "description": c.site.metaDescription,
    "telephone": `+91${c.site.phone}`,
    "email": c.site.email,
    "address": c.site.address,
    "founder": c.site.ownerName,
  };
  let bizScript = document.getElementById('bizSchema');
  if(!bizScript){ bizScript = document.createElement('script'); bizScript.type='application/ld+json'; bizScript.id='bizSchema'; document.head.appendChild(bizScript); }
  bizScript.textContent = JSON.stringify(bizSchema);

  // callback
  document.getElementById('callback').innerHTML = `
    <div class="container">
      <div class="reveal">
        <span class="eyebrow">Get In Touch</span>
        <h2>${c.callback.sectionTitle}</h2>
        <p>${c.callback.sectionSubtitle}</p>
        <ul class="callback-list">
          <li>${icon('check','icon-16')} Your details are sent to the advisor via WhatsApp</li>
          <li>${icon('check','icon-16')} Guidance from ${c.about.signatureName} directly</li>
        </ul>
      </div>
      <div class="form-card reveal">
        <form id="callbackForm">
          <div class="form-group"><label>Name</label><input type="text" id="cbName" placeholder="${c.callback.namePlaceholder}" required></div>
          <div class="form-group"><label>Phone Number</label><input type="tel" id="cbPhone" placeholder="${c.callback.phonePlaceholder}" required pattern="[0-9]{10}"></div>
          <div class="form-group"><label>Interested In</label>
            <select id="cbInterest">
              ${c.categories.items.map(it=>`<option>${it.title}</option>`).join('')}
              <option>Not Sure — Please Guide Me</option>
            </select>
          </div>
          <div class="form-group"><label>Approximate cover you want to explore</label>
            <select id="cbCover">
              <option>Not sure — please guide me</option>
              <option>Up to ₹10 lakh</option>
              <option>₹10–25 lakh</option>
              <option>₹25–50 lakh</option>
              <option>₹50 lakh–₹1 crore</option>
              <option>₹1 crore or more</option>
            </select>
          </div>
          <div class="form-group"><label>Preferred time to contact</label>
            <select id="cbTime">
              <option>Any convenient time</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>
          </div>
          <label class="lead-consent"><input type="checkbox" id="cbConsent" required> I agree to share these details with the advisor for this enquiry.</label>
          <button type="submit" class="btn btn-gold btn-block btn-lg">${icon('whatsapp')} ${c.callback.buttonText}</button>
          <p class="form-note">Clicking below opens WhatsApp with your details pre-filled to ${c.about.signatureName}.</p>
        </form>
      </div>
    </div>`;

  document.getElementById('callbackForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('cbName').value;
    const phone = document.getElementById('cbPhone').value;
    const interest = document.getElementById('cbInterest').value;
    const cover = document.getElementById('cbCover').value;
    const contactTime = document.getElementById('cbTime').value;
    const msg = `NEW WEBSITE ENQUIRY — SURAKSHA MITRA\nName: ${name}\nPhone: ${phone}\nInsurance need: ${interest}\nCover range: ${cover}\nPreferred contact time: ${contactTime}\nSource: Website\nPlease contact me to discuss options. I understand that policy eligibility and terms are decided by the insurer.`;
    if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,''))){ alert('Please enter a valid 10-digit Indian mobile number.'); return; }
    window.open(waLink(c.site.whatsapp, msg), '_blank', 'noopener,noreferrer');
  });

  // contact
  document.getElementById('contact').innerHTML = `
    <div class="container">
      <div class="section-head reveal" style="grid-column:1/-1;max-width:none;">
        <span class="eyebrow">Contact</span>
        <h2>Speak with an Insurance Advisor</h2>
      </div>
    </div>
    <div class="container">
      <div class="contact-card reveal">
        <div class="contact-row"><div class="ic">${icon('phone')}</div><div><strong>Call Us</strong><span>+91 ${c.site.phone}</span></div></div>
        <div class="contact-row"><div class="ic">${icon('whatsapp')}</div><div><strong>WhatsApp</strong><span>+91 ${c.site.phone}</span></div></div>
        <div class="contact-row"><div class="ic">${icon('mail')}</div><div><strong>Email</strong><span>${c.site.email}</span></div></div>
        <div class="contact-row"><div class="ic">${icon('pin')}</div><div><strong>Address</strong><span>${c.site.address}</span></div></div>
        <a href="${telHref}" class="btn btn-navy btn-block btn-lg">${icon('phone')} Call Now</a>
      </div>
      <div class="map-wrap reveal"><iframe src="${c.site.mapEmbedUrl}" loading="lazy" title="Location map"></iframe></div>
    </div>`;

  // footer
  document.getElementById('footer').innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-brand"><span class="brand-mark">${c.site.favicon}</span>${c.site.logoText}</div>
          <p>${c.footer.about}</p>
          <div class="footer-social">
            ${c.site.socialLinks.facebook ? `<a href="${c.site.socialLinks.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('fb','icon-16')}</a>` : ''}
            ${c.site.socialLinks.instagram ? `<a href="${c.site.socialLinks.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('ig','icon-16')}</a>` : ''}
            ${c.site.socialLinks.linkedin ? `<a href="${c.site.socialLinks.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('li','icon-16')}</a>` : ''}
            ${c.site.socialLinks.youtube ? `<a href="${c.site.socialLinks.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icon('yt','icon-16')}</a>` : ''}
          </div>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <a href="#categories">Insurance Plans</a>
          <a href="#about">About Us</a>
          <a href="#testimonials">Customer Feedback</a>
          <a href="#faq">FAQ</a>
          <a href="#callback">Get Callback</a>
        </div>
        <div class="footer-col">
          <h4>Popular Plans</h4>
          <a href="#categories">LIC Plans</a>
          <a href="#categories">Health Insurance</a>
          <a href="#categories">Term Insurance</a>
          <a href="#categories">Car Insurance</a>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <a href="${telHref}">${icon('phone','icon-16')} +91 ${c.site.phone}</a>
          <a href="${waHref}" target="_blank" rel="noopener">${icon('whatsapp','icon-16')} WhatsApp Us</a>
          <a href="mailto:${c.site.email}">${icon('mail','icon-16')} ${c.site.email}</a>
          <p>${c.site.address}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>${c.footer.copyrightText}</span>
        <span><a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp; <a href="terms.html">Terms</a> &nbsp;·&nbsp; <a href="disclaimer.html">Disclaimer</a></span>
      </div>
    </div>`;

  // floating whatsapp + sticky call
  document.getElementById('floatWa').href = waHref;
  document.getElementById('stickyCallLink').href = telHref;
  document.getElementById('stickyWaLink').href = waHref;

  const calc = ()=>{
    const v = id => Math.max(0, Number(document.getElementById(id).value) || 0);
    const yrs = v('cAge') ? Math.min(v('cYrs'), Math.max(0, 60 - v('cAge'))) : v('cYrs');
    const need = Math.max(0, v('cExp')*yrs + v('cLoan') - v('cSave'));
    const txt = '₹' + need.toLocaleString('en-IN');
    document.getElementById('cOut').textContent = 'Estimated cover: ' + txt;
    document.getElementById('cWa').href = waLink(c.site.whatsapp, `Hello, the website calculator estimates about ${txt} of life cover for me. Please guide me.`);
  };
  ['cAge','cExp','cYrs','cLoan','cSave'].forEach(id=> document.getElementById(id).oninput = calc);
  calc();

  const xray = ()=>{
    const r = Number(document.getElementById('room').value), share = Math.min(1, 5000/r), paid = Math.round(200000*share);
    const inr = n => '₹' + n.toLocaleString('en-IN');
    document.getElementById('roomv').textContent = inr(r);
    document.getElementById('paid').textContent = inr(paid);
    document.getElementById('own').textContent = inr(200000 - paid);
    document.getElementById('xfill').style.width = share*100 + '%';
    document.getElementById('xwa').href = waLink(c.site.whatsapp, 'Namaste, mujhe health policy ki room rent limit samajhni hai.');
  };
  document.getElementById('room').oninput = xray;
  xray();

  observeReveals();
  initGalleryMotion();
}

function observeReveals(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold:.12 });
  els.forEach(el=> io.observe(el));
}

/* theme toggle */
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

/* mobile nav */
function initMobileNav(){
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  hamburger.addEventListener('click', ()=> drawer.classList.add('open'));
  closeBtn.addEventListener('click', ()=> drawer.classList.remove('open'));
  drawer.addEventListener('click', (e)=>{ if(e.target === drawer) drawer.classList.remove('open'); });
  drawer.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> drawer.classList.remove('open')));
}

document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  initMobileNav();
  loadContent();
});


function initGalleryMotion(){
  const tiles=[...document.querySelectorAll('.gallery-tile')];
  if(!tiles.length||!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('gallery-seen');observer.unobserve(entry.target)}});
  },{threshold:.18});
  tiles.forEach(tile=>observer.observe(tile));
}
