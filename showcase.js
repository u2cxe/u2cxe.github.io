/* V19: local navigation, section reveals, and focus signal animations. */
(() => {
 const q=s=>document.querySelector(s);
 const dialog=document.createElement('dialog');dialog.className='jump-dialog';
 dialog.innerHTML='<div class="jump-head"><span>U2CXE / QUICK ACCESS</span><button type="button" aria-label="Close quick access">Esc ×</button></div><label for="jump-search">Where do you want to go?</label><input id="jump-search" type="search" placeholder="Search awards, skills, certificates…" autocomplete="off"><div class="jump-results"></div><p class="jump-hint">↑ ↓ Navigate · Enter Open · Esc Close</p>';
 document.body.append(dialog);
 const routes=[['top','Home & operator console','Start here / terminal'],['achievements','TryHackMe & awards',`Top ${THM_PROFILE.topPercent}% · #${THM_PROFILE.globalRank.toLocaleString('en-US')} · ${THM_PROFILE.badges} badges`],['weapon','Skills & toolkit','Explore my learning toolkit'],['creds','Certificates','Credentials, PDFs & verification'],['network-lab','Network simulation','Explore the existing lab'],['path','Learning roadmap','What comes next'],['contact','Get in touch','GitHub & LinkedIn']];
 const trigger=document.createElement('button');trigger.type='button';trigger.className='jump-trigger';trigger.textContent='Quick access';trigger.setAttribute('aria-haspopup','dialog');
 const anchor=q('.focus-console');anchor.append(trigger);
 const input=q('#jump-search'),results=dialog.querySelector('.jump-results');let selected=0,returnFocus;
 function highlight(){[...results.children].forEach((b,i)=>b.classList.toggle('jump-selected',i===selected));}
 function render(){results.replaceChildren();selected=0;const term=input.value.toLowerCase();routes.filter(r=>r.join(' ').toLowerCase().includes(term)).forEach(([id,label,detail])=>{const b=document.createElement('button');b.type='button';const title=document.createElement('strong'),sub=document.createElement('span');title.textContent=label;sub.textContent=detail;b.append(title,sub);b.onclick=()=>{dialog.close();const target=document.getElementById(id);target.scrollIntoView({behavior:document.body.classList.contains('calm')?'instant':'smooth'});target.tabIndex=-1;target.focus({preventScroll:true});};results.append(b);});if(!results.children.length){const empty=document.createElement('p');empty.textContent='No matching section. Try “certificates” or “skills”.';results.append(empty);}highlight();}
 function open(){if(dialog.open)return;returnFocus=document.activeElement;input.value='';render();dialog.showModal();input.focus();}
 trigger.onclick=open;dialog.querySelector('.jump-head button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 input.addEventListener('input',render);input.addEventListener('keydown',e=>{const buttons=results.querySelectorAll('button');if(!buttons.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:buttons.length-1))%buttons.length;highlight();buttons[selected].scrollIntoView({block:'nearest'});}if(e.key==='Enter'){e.preventDefault();buttons[selected].click();}});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():open();}});
 // Separate paths visualize each focus, without executing scans or network requests.
 const art=q('.focus-art');art.insertAdjacentHTML('beforeend','<svg class="focus-paths" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 5 L90 75 L10 75 Z"/><path d="M5 50 H95 M50 5 V95"/><path d="M10 20 H50 V80 H90 M10 80 H50 V20 H90"/></svg>');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('showcase-visible',e.isIntersecting)),{threshold:.08});
 document.querySelectorAll('.sec,.focus-console').forEach(n=>observer.observe(n));
 document.querySelectorAll('.sec h2').forEach(h=>{const wrap=document.createElement('span');wrap.className='heading-signal';wrap.setAttribute('aria-hidden','true');for(let i=0;i<7;i++){const line=document.createElement('i');line.style.setProperty('--signal-index',i);wrap.append(line);}h.append(wrap);});
})();
