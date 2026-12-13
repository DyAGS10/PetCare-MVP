const serviceDialog=document.getElementById('serviceDialog');
const accountDialog=document.getElementById('accountDialog');
let selectedService='';
const descriptions={
 'Clínica Huellas':'Consulta general y valoración preventiva para perros y gatos.',
 'Patitas Limpias':'Baño, cepillado y cuidado estético con trato amable.',
 'Paseos Colitas':'Salidas recreativas y actividad física supervisada.',
 'Hogar Peludo':'Cuidado temporal en espacios preparados para mascotas.'
};
document.querySelectorAll('.book-btn').forEach(btn=>btn.addEventListener('click',()=>{
 selectedService=btn.dataset.service;
 document.getElementById('modalTitle').textContent=selectedService;
 document.getElementById('modalDescription').textContent=descriptions[selectedService];
 serviceDialog.showModal();
}));
const key='petcare.requests.v1';
let bookings=[];
try { bookings=JSON.parse(localStorage.getItem(key)||'[]'); if(!Array.isArray(bookings)) bookings=[]; } catch { bookings=[]; }
function renderBookings(){
 const list=document.getElementById('bookingList'); list.replaceChildren();
 if(!bookings.length){const empty=document.createElement('div');empty.className='booking-empty';empty.textContent='Aún no tienes solicitudes.';list.append(empty);}
 bookings.forEach(b=>{const item=document.createElement('div');item.className='booking-item';const left=document.createElement('span');left.textContent=b.id+' · '+b.service+' · '+b.pet+' · '+b.date;const status=document.createElement('span');status.className='status';status.textContent='Pendiente de confirmación';item.append(left,status);list.append(item);});
}
renderBookings();
const dateInput=document.getElementById('bookingDate');
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
dateInput.min=today();
document.getElementById('requestBooking').addEventListener('click',e=>{
 e.preventDefault();const pet=document.getElementById('petName').value.trim();const date=dateInput.value;
 if(!pet||!date||date<today()){alert('Escribe el nombre de tu mascota y selecciona una fecha válida.');return;}
 const next=[{id:'PC-'+Date.now(),service:selectedService,pet,date},...bookings];
 try{localStorage.setItem(key,JSON.stringify(next));}catch{alert('No fue posible guardar la solicitud. Revisa el almacenamiento del navegador.');return;}
 bookings=next;renderBookings();serviceDialog.close();document.getElementById('petName').value='';dateInput.value='';location.hash='reservas';
});
function openAccount(mode){document.getElementById('accountTitle').textContent=mode;accountDialog.showModal();}
document.getElementById('loginBtn').addEventListener('click',()=>openAccount('Iniciar sesión'));
document.getElementById('registerBtn').addEventListener('click',()=>openAccount('Crear cuenta'));
document.getElementById('accountSubmit').addEventListener('click',e=>{e.preventDefault();alert('Demostración visual: la autenticación no está implementada.');accountDialog.close();});
const searchInput=document.getElementById('searchInput'),categorySelect=document.getElementById('categorySelect');
function filterServices(){
 const normalize=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); const q=normalize(searchInput.value.trim()),cat=categorySelect.value;let count=0;
 document.querySelectorAll('.service-card').forEach(card=>{
  const ok=(cat==='todos'||card.dataset.category===cat)&&normalize(card.dataset.name).includes(q);
  card.hidden=!ok;if(ok)count++;
 });
 document.getElementById('emptyState').hidden=count!==0;
 document.querySelectorAll('.category-card').forEach(c=>c.classList.toggle('active',c.dataset.filter===cat));
}
document.getElementById('searchBtn').addEventListener('click',filterServices);
searchInput.addEventListener('input',filterServices);
categorySelect.addEventListener('change',filterServices);
document.querySelectorAll('.category-card').forEach(c=>c.addEventListener('click',()=>{categorySelect.value=c.dataset.filter;filterServices();}));
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('nav-open'));
