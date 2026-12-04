/* ==========================================================================
   Suraksha Mitra — Visual Website Editor
   Reads and writes content.json directly to your GitHub repository using
   the GitHub REST API, so the live website updates automatically.
   ========================================================================== */

const ICON_OPTIONS = [
  ['shield','Shield'], ['heart','Heart'], ['medical','Medical Cross'], ['hospital','Hospital'],
  ['term','Term Shield'], ['child','Child'], ['pension','Pension Clock'], ['retire','Retirement Home'],
  ['bike','Bike'], ['car','Car'], ['truck','Truck'], ['travel','Travel Plane'], ['accident','Accident Shield'],
  ['invest','Investment Growth'], ['tax','Tax Document'], ['bolt','Lightning Bolt'], ['person','Person'],
  ['badge','Badge'], ['gift','Gift'], ['eye','Eye'], ['doc','Document']
];

let ghConfig = null;   // {owner, repo, branch, token}
let current = null;    // in-memory content object
let fileSha = null;    // GitHub file sha for content.json, needed to commit updates

/* ---------------- Setup / connection ---------------- */

function loadSetup(){
  // Remove legacy persistent token storage from older editor versions.
  localStorage.removeItem('sm-admin-config');
  const saved = sessionStorage.getItem('sm-admin-config');
  if(saved){
    ghConfig = JSON.parse(saved);
    document.getElementById('setupScreen').style.display = 'none';
    document.getElementById('editorScreen').style.display = 'block';
    document.getElementById('repoTag').textContent = `${ghConfig.owner}/${ghConfig.repo} (${ghConfig.branch})`;
    reloadContent();
  } else {
    document.getElementById('setupScreen').style.display = 'block';
  }
}

function saveSetup(){
  const owner = document.getElementById('setupOwner').value.trim();
  const repo = document.getElementById('setupRepo').value.trim();
  const branch = document.getElementById('setupBranch').value.trim() || 'main';
  const token = document.getElementById('setupToken').value.trim();
  const status = document.getElementById('setupStatus');
  if(!owner || !repo || !token){
    status.className = 'a-status err'; status.textContent = 'Please fill in all fields.'; return;
  }
  ghConfig = { owner, repo, branch, token };
  sessionStorage.setItem('sm-admin-config', JSON.stringify(ghConfig));
  status.className = 'a-status ok'; status.textContent = 'Connected! Loading your website…';
  setTimeout(loadSetup, 400);
}

function disconnect(){
  if(!confirm('Disconnect the editor from your website? You can reconnect anytime with the same details.')) return;
  sessionStorage.removeItem('sm-admin-config');
  location.reload();
}

/* ---------------- GitHub API ---------------- */

async function ghGetFile(){
  const url = `https://api.github.com/repos/${ghConfig.owner}/${ghConfig.repo}/contents/docs/content.json?ref=${ghConfig.branch}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${ghConfig.token}`, Accept: 'application/vnd.github+json' } });
  if(!res.ok) throw new Error(`Could not load content.json (${res.status}). Check your repository name and token.`);
  const data = await res.json();
  fileSha = data.sha;
  const decoded = decodeURIComponent(escape(atob(data.content)));
  return JSON.parse(decoded);
}

async function ghPutFile(newContentObj, message){
  const url = `https://api.github.com/repos/${ghConfig.owner}/${ghConfig.repo}/contents/docs/content.json`;
  const jsonStr = JSON.stringify(newContentObj, null, 2);
  const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
  const res = await fetch(url, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${ghConfig.token}`, Accept: 'application/vnd.github+json' },
    body: JSON.stringify({ message, content: b64, sha: fileSha, branch: ghConfig.branch })
  });
  if(!res.ok){
    const err = await res.json().catch(()=>({}));
    throw new Error(err.message || `Could not save (${res.status}).`);
  }
  const data = await res.json();
  fileSha = data.content.sha;
}

/* ---------------- Load & render ---------------- */

async function reloadContent(){
  const loadStatus = document.getElementById('loadStatus');
  const form = document.getElementById('editorForm');
  form.style.display = 'none';
  loadStatus.style.display = 'block';
  loadStatus.className = 'a-status';
  loadStatus.textContent = 'Loading your website content…';
  try{
    current = await ghGetFile();
    renderForm();
    loadStatus.style.display = 'none';
    form.style.display = 'block';
  }catch(e){
    loadStatus.className = 'a-status err';
    loadStatus.textContent = '⚠️ ' + e.message;
  }
}

async function saveContent(){
  const bar = event.target;
  bar.disabled = true; bar.textContent = 'Saving…';
  try{
    await ghPutFile(current, 'Update website content via visual editor');
    bar.textContent = '✅ Saved! Live in ~30 seconds';
    setTimeout(()=>{ bar.textContent = '💾 Save & Publish to Website'; bar.disabled = false; }, 2500);
  }catch(e){
    alert('⚠️ Could not save: ' + e.message);
    bar.textContent = '💾 Save & Publish to Website'; bar.disabled = false;
  }
}

/* ---------------- Form building helpers ---------------- */

function el(tag, attrs={}, ...children){
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=>{
    if(k==='class') node.className = v;
    else if(k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  });
  children.forEach(c=> node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
  return node;
}

function fieldRow(label, inputEl){
  const row = el('div', {class:'a-row'});
  row.appendChild(el('label', {}, label));
  row.appendChild(inputEl);
  return row;
}

function textInput(value, onChange, multiline=false){
  const input = el(multiline ? 'textarea' : 'input', { type:'text', value: multiline?undefined:value });
  if(multiline) input.value = value || '';
  input.addEventListener('input', ()=> onChange(input.value));
  return input;
}

function selectInput(value, options, onChange){
  const sel = el('select', {});
  options.forEach(([val,label])=>{
    const opt = el('option', {value:val}, label);
    if(val===value) opt.setAttribute('selected','selected');
    sel.appendChild(opt);
  });
  sel.addEventListener('change', ()=> onChange(sel.value));
  return sel;
}

function card(title, desc, ...content){
  const c = el('div', {class:'a-card'});
  c.appendChild(el('h2', {}, title));
  if(desc) c.appendChild(el('p', {class:'a-desc'}, desc));
  content.forEach(x=> c.appendChild(x));
  return c;
}

/* ---------------- Repeatable array section ---------------- */

function arraySection(arr, fields, itemLabel, rerender){
  const wrap = el('div', {});
  arr.forEach((item, idx)=>{
    const itemCard = el('div', {class:'a-item-card'});
    const head = el('div', {class:'a-item-head'},
      el('span', {}, `${itemLabel} ${idx+1}`),
      el('button', {type:'button', class:'a-btn a-btn-danger a-btn-sm', onclick:()=>{ arr.splice(idx,1); rerender(); }}, '✕ Remove')
    );
    itemCard.appendChild(head);
    fields.forEach(f=>{
      let inputEl;
      if(f.type === 'select'){
        inputEl = selectInput(item[f.key], f.options, v=> item[f.key]=v);
      } else if(f.type === 'number'){
        inputEl = el('select', {});
        [1,2,3,4,5].forEach(n=>{
          const opt = el('option', {value:n}, `${n} star${n>1?'s':''}`);
          if(item[f.key]===n) opt.setAttribute('selected','selected');
          inputEl.appendChild(opt);
        });
        inputEl.addEventListener('change', ()=> item[f.key] = parseInt(inputEl.value,10));
      } else {
        inputEl = textInput(item[f.key], v=> item[f.key]=v, f.type==='textarea');
      }
      itemCard.appendChild(fieldRow(f.label, inputEl));
    });
    wrap.appendChild(itemCard);
  });
  return wrap;
}

/* ---------------- Main form renderer ---------------- */

function renderForm(){
  const form = document.getElementById('editorForm');
  form.innerHTML = '';

  // --- Business Info ---
  form.appendChild(card('🏢 Business Information', 'Your core contact details — shown across the whole site.',
    fieldRow('Business Name', textInput(current.site.businessName, v=>current.site.businessName=v)),
    fieldRow('Header Logo Text', textInput(current.site.logoText, v=>current.site.logoText=v)),
    fieldRow('Owner Name', textInput(current.site.ownerName, v=>current.site.ownerName=v)),
    el('div',{class:'a-grid2'},
      fieldRow('Phone Number (10 digit)', textInput(current.site.phone, v=>current.site.phone=v)),
      fieldRow('WhatsApp Number (with 91, no +)', textInput(current.site.whatsapp, v=>current.site.whatsapp=v))
    ),
    fieldRow('Email Address', textInput(current.site.email, v=>current.site.email=v)),
    fieldRow('Office Address', textInput(current.site.address, v=>current.site.address=v, true)),
    fieldRow('Business Hours', textInput(current.site.businessHours, v=>current.site.businessHours=v)),
    fieldRow('Google Maps Embed Link (see README for how to get this)', textInput(current.site.mapEmbedUrl, v=>current.site.mapEmbedUrl=v)),
    fieldRow('SEO Description (shown on Google search results)', textInput(current.site.metaDescription, v=>current.site.metaDescription=v, true))
  ));

  // --- Social Links ---
  form.appendChild(card('🔗 Social Media Links', 'Leave as-is if you don\'t have a page yet.',
    fieldRow('Facebook URL', textInput(current.site.socialLinks.facebook, v=>current.site.socialLinks.facebook=v)),
    fieldRow('Instagram URL', textInput(current.site.socialLinks.instagram, v=>current.site.socialLinks.instagram=v)),
    fieldRow('LinkedIn URL', textInput(current.site.socialLinks.linkedin, v=>current.site.socialLinks.linkedin=v)),
    fieldRow('YouTube URL', textInput(current.site.socialLinks.youtube, v=>current.site.socialLinks.youtube=v))
  ));

  // --- Hero ---
  form.appendChild(card('🖼️ Homepage — Top Banner', 'The very first thing visitors see.',
    fieldRow('Small Label Above Headline', textInput(current.hero.eyebrow, v=>current.hero.eyebrow=v)),
    fieldRow('Big Headline', textInput(current.hero.headline, v=>current.hero.headline=v)),
    fieldRow('Trust-Building Message', textInput(current.hero.subheadline, v=>current.hero.subheadline=v, true)),
    fieldRow('Trust Line (small text with stats)', textInput(current.hero.trustLine, v=>current.hero.trustLine=v)),
    el('div',{class:'a-grid2'},
      fieldRow('Call Button Text', textInput(current.hero.primaryButtonText, v=>current.hero.primaryButtonText=v)),
      fieldRow('WhatsApp Button Text', textInput(current.hero.whatsappButtonText, v=>current.hero.whatsappButtonText=v))
    ),
    fieldRow('Free Consultation Button Text', textInput(current.hero.consultButtonText, v=>current.hero.consultButtonText=v)),
    fieldRow('Banner Photo URL', textInput(current.hero.heroImage, v=>current.hero.heroImage=v)),
    el('div',{class:'a-grid2'},
      fieldRow('Trust Badge 1', textInput(current.hero.badge1, v=>current.hero.badge1=v)),
      fieldRow('Trust Badge 2', textInput(current.hero.badge2, v=>current.hero.badge2=v))
    ),
    fieldRow('Trust Badge 3', textInput(current.hero.badge3, v=>current.hero.badge3=v))
  ));

  // --- Urgency ---
  form.appendChild(card('⏰ Urgency Section', '"Don\'t Wait Until It\'s Too Late" style banner.',
    fieldRow('Headline', textInput(current.urgency.headline, v=>current.urgency.headline=v)),
    fieldRow('Sub Text', textInput(current.urgency.subtext, v=>current.urgency.subtext=v, true)),
    fieldRow('Button Text', textInput(current.urgency.buttonText, v=>current.urgency.buttonText=v))
  ));

  // --- Categories ---
  const catContainer = el('div', {});
  function rerenderCats(){ catContainer.innerHTML=''; catContainer.appendChild(buildCatList()); }
  function buildCatList(){
    return arraySection(current.categories.items, [
      {key:'icon', label:'Icon', type:'select', options: ICON_OPTIONS},
      {key:'title', label:'Plan Name', type:'text'},
      {key:'desc', label:'Short Description', type:'textarea'}
    ], 'Plan', rerenderCats);
  }
  catContainer.appendChild(buildCatList());
  form.appendChild(card('📋 Insurance & Investment Plans', 'The grid of insurance categories on your homepage.',
    fieldRow('Section Title', textInput(current.categories.sectionTitle, v=>current.categories.sectionTitle=v)),
    fieldRow('Section Subtitle', textInput(current.categories.sectionSubtitle, v=>current.categories.sectionSubtitle=v)),
    catContainer,
    el('button', {type:'button', class:'a-btn a-btn-outline', onclick:()=>{ current.categories.items.push({icon:'shield', title:'New Plan', desc:'Description here'}); rerenderCats(); }}, '+ Add Plan')
  ));

  // --- Benefits ---
  const benContainer = el('div', {});
  function rerenderBen(){ benContainer.innerHTML=''; benContainer.appendChild(buildBenList()); }
  function buildBenList(){
    return arraySection(current.benefits.items, [
      {key:'icon', label:'Icon', type:'select', options: ICON_OPTIONS},
      {key:'title', label:'Title', type:'text'},
      {key:'desc', label:'Description', type:'textarea'}
    ], 'Benefit', rerenderBen);
  }
  benContainer.appendChild(buildBenList());
  form.appendChild(card('✅ Why Choose Us', 'Benefits shown to build trust.',
    fieldRow('Section Title', textInput(current.benefits.sectionTitle, v=>current.benefits.sectionTitle=v)),
    fieldRow('Section Subtitle', textInput(current.benefits.sectionSubtitle, v=>current.benefits.sectionSubtitle=v)),
    benContainer,
    el('button', {type:'button', class:'a-btn a-btn-outline', onclick:()=>{ current.benefits.items.push({icon:'badge', title:'New Benefit', desc:'Description here'}); rerenderBen(); }}, '+ Add Benefit')
  ));

  // --- Stats ---
  form.appendChild(card('📊 Customer Satisfaction Numbers', 'Big trust numbers shown in a dark strip.',
    el('div',{class:'a-grid2'},
      fieldRow('Number 1', textInput(current.stats.stat1Number, v=>current.stats.stat1Number=v)),
      fieldRow('Label 1', textInput(current.stats.stat1Label, v=>current.stats.stat1Label=v))
    ),
    el('div',{class:'a-grid2'},
      fieldRow('Number 2', textInput(current.stats.stat2Number, v=>current.stats.stat2Number=v)),
      fieldRow('Label 2', textInput(current.stats.stat2Label, v=>current.stats.stat2Label=v))
    ),
    el('div',{class:'a-grid2'},
      fieldRow('Number 3', textInput(current.stats.stat3Number, v=>current.stats.stat3Number=v)),
      fieldRow('Label 3', textInput(current.stats.stat3Label, v=>current.stats.stat3Label=v))
    ),
    el('div',{class:'a-grid2'},
      fieldRow('Number 4', textInput(current.stats.stat4Number, v=>current.stats.stat4Number=v)),
      fieldRow('Label 4', textInput(current.stats.stat4Label, v=>current.stats.stat4Label=v))
    )
  ));

  // --- Claim Assistance ---
  form.appendChild(card('🤝 Claim Assistance Section', '',
    fieldRow('Headline', textInput(current.claimAssistance.headline, v=>current.claimAssistance.headline=v)),
    fieldRow('Description', textInput(current.claimAssistance.subtext, v=>current.claimAssistance.subtext=v, true)),
    fieldRow('Point 1', textInput(current.claimAssistance.point1, v=>current.claimAssistance.point1=v)),
    fieldRow('Point 2', textInput(current.claimAssistance.point2, v=>current.claimAssistance.point2=v)),
    fieldRow('Point 3', textInput(current.claimAssistance.point3, v=>current.claimAssistance.point3=v))
  ));

  // --- Testimonials ---
  const testContainer = el('div', {});
  function rerenderTest(){ testContainer.innerHTML=''; testContainer.appendChild(buildTestList()); }
  function buildTestList(){
    return arraySection(current.testimonials.items, [
      {key:'name', label:'Customer Name', type:'text'},
      {key:'role', label:'Role / City', type:'text'},
      {key:'text', label:'Review Text', type:'textarea'},
      {key:'rating', label:'Star Rating', type:'number'}
    ], 'Review', rerenderTest);
  }
  testContainer.appendChild(buildTestList());
  form.appendChild(card('⭐ Customer Testimonials', 'Real reviews build trust — keep these genuine.',
    fieldRow('Section Title', textInput(current.testimonials.sectionTitle, v=>current.testimonials.sectionTitle=v)),
    fieldRow('Section Subtitle', textInput(current.testimonials.sectionSubtitle, v=>current.testimonials.sectionSubtitle=v)),
    testContainer,
    el('button', {type:'button', class:'a-btn a-btn-outline', onclick:()=>{ current.testimonials.items.push({name:'Customer Name', role:'City', text:'Review text here', rating:5}); rerenderTest(); }}, '+ Add Testimonial')
  ));

  // --- About ---
  form.appendChild(card('👤 About Us', '',
    fieldRow('Section Title', textInput(current.about.sectionTitle, v=>current.about.sectionTitle=v)),
    fieldRow('About Text', textInput(current.about.text, v=>current.about.text=v, true)),
    fieldRow('Owner Name (signature)', textInput(current.about.signatureName, v=>current.about.signatureName=v)),
    fieldRow('Owner Title', textInput(current.about.signatureRole, v=>current.about.signatureRole=v))
  ));

  // --- FAQ ---
  const faqContainer = el('div', {});
  function rerenderFaq(){ faqContainer.innerHTML=''; faqContainer.appendChild(buildFaqList()); }
  function buildFaqList(){
    return arraySection(current.faq.items, [
      {key:'q', label:'Question', type:'text'},
      {key:'a', label:'Answer', type:'textarea'}
    ], 'Question', rerenderFaq);
  }
  faqContainer.appendChild(buildFaqList());
  form.appendChild(card('❓ Frequently Asked Questions', '',
    fieldRow('Section Title', textInput(current.faq.sectionTitle, v=>current.faq.sectionTitle=v)),
    faqContainer,
    el('button', {type:'button', class:'a-btn a-btn-outline', onclick:()=>{ current.faq.items.push({q:'New Question?', a:'Answer here'}); rerenderFaq(); }}, '+ Add Question')
  ));

  // --- Callback Form ---
  form.appendChild(card('📞 Callback Form Text', '',
    fieldRow('Section Title', textInput(current.callback.sectionTitle, v=>current.callback.sectionTitle=v)),
    fieldRow('Section Subtitle', textInput(current.callback.sectionSubtitle, v=>current.callback.sectionSubtitle=v)),
    fieldRow('Button Text', textInput(current.callback.buttonText, v=>current.callback.buttonText=v))
  ));

  // --- Footer & Legal ---
  form.appendChild(card('📄 Footer & Legal Text', '',
    fieldRow('Footer About Text', textInput(current.footer.about, v=>current.footer.about=v, true)),
    fieldRow('Copyright Line', textInput(current.footer.copyrightText, v=>current.footer.copyrightText=v)),
    fieldRow('Disclaimer Text', textInput(current.legal.disclaimer, v=>current.legal.disclaimer=v, true))
  ));

  form.appendChild(el('div', {style:'height:20px;'}));
}

document.addEventListener('DOMContentLoaded', loadSetup);
