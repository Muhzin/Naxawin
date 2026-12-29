const cfg = window.NAXAWIN_CONFIG || {};
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu(){ menu.setAttribute('aria-expanded','false'); nav.classList.remove('open'); }
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true'; menu.setAttribute('aria-expanded',String(!open)); nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('#year').textContent=new Date().getFullYear();
if(document.querySelector('#enquiry-form')){
const form=document.querySelector('#enquiry-form');
const status=document.querySelector('#form-status');
const submit=form.querySelector('[type=submit]');
const copy=document.querySelector('#copy-enquiry');
const interest=form.elements.interest;
const requested=new URLSearchParams(location.search).get('interest');
if(requested&&Array.from(interest.options).some(o=>o.value===requested))interest.value=requested;
document.querySelectorAll('[data-interest]').forEach(a=>a.addEventListener('click',()=>{interest.value=a.dataset.interest}));
let lastBody='';
const endpoint=typeof cfg.enquiryEndpoint==='string' ? cfg.enquiryEndpoint.trim() : '';
if(endpoint){submit.textContent='Send enquiry →'; status.textContent='Your enquiry will be sent to NaxaWin.';}
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(form));
  const subject='Website enquiry from '+data.company;
  lastBody=['Name: '+data.name,'Company: '+data.company,'Work email: '+data.email,'Phone: '+(data.phone||'Not provided'),'Focus area: '+data.interest,'','Challenge:',data.message].join('\n');
  copy.hidden=false;
  if(!endpoint){status.textContent='Email draft requested. If your email app did not open, copy the enquiry and email info@naxawin.com.';window.location.href='mailto:info@naxawin.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lastBody);return;}
  submit.disabled=true;status.textContent='Sending…';
  try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw new Error('Request failed');status.textContent='Thank you. Your enquiry has been submitted.';form.reset();}
  catch(err){status.textContent='Unable to send. Please copy your enquiry and email info@naxawin.com.';}
  finally{submit.disabled=false;}
});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(lastBody);status.textContent='Enquiry copied. You can paste it into your email.';}catch{status.textContent='Copy is unavailable in this browser. Please use the email link.';}});
function addContact(label,href){const a=document.createElement('a');a.textContent=label;a.href=href;a.className='contact-email extra';document.querySelector('#extra-contact').append(a)}
if(/^\+?[0-9 ()-]{7,20}$/.test(cfg.phone||''))addContact(cfg.phone,'tel:'+cfg.phone.replace(/[^+0-9]/g,''));
if(/^\d{8,15}$/.test(cfg.whatsapp||''))addContact('WhatsApp Business','https://wa.me/'+cfg.whatsapp);
if(/^https:\/\/(www\.)?linkedin\.com\/company\//.test(cfg.linkedin||''))addContact('LinkedIn company page',cfg.linkedin);

}

// Careers: create a draft only. Applicants manually attach a CV and send.
const careerForm=document.querySelector('#career-form');
if(careerForm){
 const status=document.querySelector('#career-status'), fallback=document.querySelector('#career-fallback'), draft=document.querySelector('#career-draft');
 document.querySelectorAll('[data-career]').forEach(a=>a.addEventListener('click',()=>{const area=a.dataset.career;if(Array.from(careerForm.elements.area.options).some(o=>o.value===area))careerForm.elements.area.value=area;}));
 careerForm.addEventListener('submit',e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(careerForm));
  const subject='Career expression of interest - '+d.area;
  const body=['Dear NaxaWin Team,','','I would like to express my interest in future opportunities.','','Name: '+d.name,'Email: '+d.email,'Area of interest: '+d.area,'Experience: '+d.experience,'LinkedIn: '+(d.linkedin||'Not provided'),'','Professional introduction:',d.message,'','I consent to sharing these details for discussion of potential career opportunities.','Kind regards,',d.name].join('\n');
  draft.value='Subject: '+subject+'\n\n'+body;fallback.hidden=false;
  status.textContent='Email draft requested. Attach your CV in your email app, review the message and send. If no email app opens, copy the text below.';
  window.location.href='mailto:info@naxawin.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 });
 document.querySelector('#career-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(draft.value);status.textContent='Application draft copied. Paste it into a new email to info@naxawin.com and attach your CV.';}catch(e){draft.focus();draft.select();status.textContent='Select and copy the draft, then paste it into your email app.';}});
}
