/* Interactive edition. Educational examples only; no network requests are made. */
(() => {
  const q = s => document.querySelector(s);
  const el = (tag, cls, text) => { const n=document.createElement(tag); n.className=cls||''; if(text)n.textContent=text; return n; };
  // Motion starts enabled on every page load; visitors can pause it for this visit.
  q('.edition').textContent='U2CXE / INTERACTIVE EDITION';
  q('.hero').insertAdjacentHTML('beforeend','<div class="hero-coordinate" aria-hidden="true">31.95° N / 35.93° E<br>AMMAN · JORDAN</div>');
  const identity=el('div','operator-id');
  identity.innerHTML='<span class="identity-prompt">$ whoami</span><strong>Abdulrahman Ghanayem<span class="typing-caret" aria-hidden="true">_</span></strong><span class="identity-focus">Red Team <i>·</i> Penetration Tester <i>·</i> Network Pentester</span>';
  q('#recon .about').before(identity);
  const ticker=el('div','signal-strip');ticker.setAttribute('aria-hidden','true');
  ticker.innerHTML='<div>'+Array.from({length:2},()=>'<span>NETWORK INTELLIGENCE</span><i>✳</i><span>THINK OFFENSIVELY</span><i>✳</i><span>LEARN. TEST. REPEAT.</span><i>✳</i><span>U2CXE</span><i>✳</i>').join('')+'</div>';
  q('.hero').after(ticker);

  const filters=el('div','journey-filters');filters.setAttribute('role','group');filters.setAttribute('aria-label','Filter learning roadmap');
  [['All milestones','all'],['Completed','done'],['In progress','now'],['Next goals','next']].forEach(([label,value])=>{const b=el('button','control',label);b.type='button';b.setAttribute('aria-pressed',String(value==='all'));b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.road li').forEach(li=>{li.hidden=!(value==='all'||value==='done'&&li.classList.contains('d')||value==='now'&&li.classList.contains('n')||value==='next'&&!li.classList.contains('d')&&!li.classList.contains('n'));});};filters.append(b);});q('.road').before(filters);
  const shortcuts=el('div','console-shortcuts');['whoami','certs','tools','lab'].forEach(command=>{const b=el('button','control',command);b.type='button';b.onclick=()=>{ci.value=command;ci.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));ci.focus();};shortcuts.append(b);});q('#ci').before(shortcuts);
  q('#con').setAttribute('aria-label','u2cxe — operator console');
  const consoleTitle=el('h3','console-title','u2cxe — operator console');q('#o').before(consoleTitle);
  sections.find(x=>x[0]==='creds')[1]='CCNA, Pre Security and Cyber Security 101 credentials';
  C.help=()=> 'whoami  certs  roadmap  links  open <site>  tools  theme  hack  lab  search  clear';
  const top=el('button','back-top','↑');top.type='button';top.setAttribute('aria-label','Back to top');top.onclick=()=>window.scrollTo({top:0,behavior:calm?'instant':'smooth'});B.append(top);const showTop=()=>top.hidden=scrollY<600;addEventListener('scroll',showTop,{passive:true});showTop();
  // Reveal new content and preserve cursor handling inside modal top layers.
  [identity].forEach(n=>{n.classList.add('rv');io.observe(n);});
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}));
})();
