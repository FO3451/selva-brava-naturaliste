// Selva Brava · interactions : menu, pastilles d'effort, calendrier des saisons, formulaire, apparitions
const burger=document.querySelector('.top__burger'),nav=document.getElementById('menu');
const setMenu=o=>{burger.setAttribute('aria-expanded',o);burger.textContent=o?'Fermer':'Menu';nav.classList.toggle('is-open',o)};
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);burger.focus()}});

// Effort : 4 pastilles carrées
document.querySelectorAll('.effort').forEach(el=>{for(let i=1;i<=4;i++){const d=document.createElement('i');if(i<=+el.dataset.n)d.className='on';el.append(d)}});
// Saison : 12 mois, les bons mois en vert mousse
const M='JFMAMJJASOND';
document.querySelectorAll('.months').forEach(el=>{const on=el.dataset.on.split(',').map(Number);[...M].forEach((l,i)=>{const d=document.createElement('i');d.textContent=l;d.setAttribute('aria-hidden','true');if(on.includes(i+1))d.className='on';el.append(d)})});

// Le bouton d'un circuit pré-sélectionne ce circuit dans le formulaire
document.querySelectorAll('[data-circuit]').forEach(b=>b.addEventListener('click',()=>{const r=document.querySelector(`input[value="${b.dataset.circuit}"]`);if(r)r.checked=true}));

// Formulaire : vérification simple puis message de confirmation
const form=document.querySelector('.form');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const nom=form.nom,mail=form.email,err=form.querySelector('.form__err');
  const okNom=nom.value.trim().length>1,okMail=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail.value);
  nom.setAttribute('aria-invalid',!okNom);mail.setAttribute('aria-invalid',!okMail);
  err.hidden=okNom&&okMail;if(!err.hidden){(okNom?mail:nom).focus();return}
  form.querySelector('.form__ok').hidden=false;form.querySelector('button').disabled=true;
});

// Apparition douce au défilement
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.sheet,.methode__photos,.methode__text,.proofs li,.quote,.form').forEach(el=>{el.classList.add('reveal');io.observe(el)});
