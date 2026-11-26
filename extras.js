(() => {
 const cards=[...document.querySelectorAll('#creds article.cert')];
 const toolbar=document.createElement('div');toolbar.className='credential-toolbar';toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Filter certificates by issuer');
 const status=document.createElement('span');status.className='filter-count';status.setAttribute('role','status');
 ['All','Cisco','TryHackMe','CyberWarFare Labs'].forEach(issuer=>{const button=document.createElement('button');button.type='button';button.className='control';button.textContent=issuer;button.setAttribute('aria-pressed',String(issuer==='All'));button.onclick=()=>{let count=0;cards.forEach(card=>{card.hidden=!(issuer==='All'||card.dataset.issuer===issuer);if(!card.hidden){count++;if(!document.body.classList.contains('calm'))card.animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:250});}});toolbar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));status.textContent=count+' credentials shown';};toolbar.append(button);});
 status.textContent=cards.length+' credentials shown';toolbar.append(status);if(cards.length)cards[0].parentElement.insertBefore(toolbar,cards[0]);
 const contact=document.querySelector('#contact');const copy=document.createElement('button');copy.type='button';copy.className='btn g copy-profile';copy.textContent='Copy profile link ↗';const feedback=document.createElement('p');feedback.className='copy-feedback';feedback.setAttribute('role','status');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText('https://u2cxe.me');feedback.textContent='Profile link copied — ready to share.';}catch{feedback.textContent='Copy this link: https://u2cxe.me';}};contact.append(copy,feedback);
})();
