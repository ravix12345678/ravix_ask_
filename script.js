/* RAVIX ASK - Premium Portfolio - script.js */
gsap.registerPlugin(ScrollTrigger);

// --- LOADER 1.5s ---
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    gsap.to(loader, { opacity:0, duration:.6, ease:'power2.out', onComplete:()=>loader.classList.add('hide') });
    initAnimations();
  }, 1500);
});

// --- CUSTOM CURSOR ---
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0, curX = 0, curY = 0;
const isTouch = 'ontouchstart' in window;

if(!isTouch){
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; cursor.style.opacity = 1; cursorDot.style.opacity = 1; });
  document.addEventListener('mouseleave', () => { cursor.style.opacity = 0; cursorDot.style.opacity = 0; });
  (function animateCursor(){
    dotX += (mouseX - dotX) * 0.25;
    dotY += (mouseY - dotY) * 0.25;
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursorDot.style.transform = `translate3d(${dotX-3}px, ${dotY-3}px, 0)`;
    cursor.style.transform = `translate3d(${curX-18}px, ${curY-18}px, 0)`;
    requestAnimationFrame(animateCursor);
  })();
  // hover grow
  document.querySelectorAll('a, button, .skill-box, .service-card, .demo-card').forEach(el=>{
    el.addEventListener('mouseenter', ()=>{ cursor.style.transform += ' scale(1.6)'; cursor.style.borderColor = 'rgba(59,130,246,0.9)'; });
    el.addEventListener('mouseleave', ()=>{ cursor.style.borderColor = 'rgba(59,130,246,0.5)'; });
  });
}

// --- HEADER SHRINK ON SCROLL ---
const header = document.getElementById('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if(y > 20) header.classList.add('shrink');
  else header.classList.remove('shrink');
  lastScroll = y;
}, { passive:true });

// --- MOBILE MENU ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', ()=>{
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
  hamburger.classList.remove('open'); navLinks.classList.remove('open');
}));

// --- ANIMATED COUNTER ---
function animateCounters(){
  const counters = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let cur = 0;
        const step = () => {
          cur += Math.ceil(target/40);
          if(cur >= target){ el.textContent = target; }
          else { el.textContent = cur; requestAnimationFrame(step); }
        };
        step();
        io.unobserve(el);
      }
    });
  },{threshold:.5});
  counters.forEach(c=>io.observe(c));
}
animateCounters();

// --- ORDER PACKAGE -> WHATSAPP ---
window.orderPackage = function(packageName, price){
  const text = `Hi RAVIX ASK, I want to order your ${packageName} Package ($${price})`;
  const url = `https://wa.me/94729692641?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// --- TOAST ---
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3500);
}

// --- FORM: FormSubmit + mailto + whatsapp ---
const orderForm = document.getElementById('orderForm');
orderForm.addEventListener('submit', function(e){
  // Let FormSubmit handle the POST, but also do extra UX
  // Prevent default for custom flow, then manually submit after side-effects
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const businessType = document.getElementById('businessType').value;
  const pkg = document.querySelector('input[name="package"]:checked')?.value || 'Pro $400';
  const message = document.getElementById('message').value.trim();

  if(!name || !businessType){
    showToast('Please fill required fields');
    return;
  }

  // 1) mailto fallback
  const subject = `New Website Order - ${businessType} - ${name}`;
  const body = `Name: ${name}\nBusiness Type: ${businessType}\nPackage: ${pkg}\nMessage: ${message}\n\nFrom: RAVIX ASK Portfolio`;
  const mailto = `mailto:raviharasankalpa27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // 2) WhatsApp with same details
  const waText = `Hi RAVIX ASK!%0A%0A*New Order*%0AName: ${name}%0ABusiness: ${businessType}%0APackage: ${pkg}%0AMessage: ${message}`;
  const waLink = `https://wa.me/94729692641?text=${waText}`;

  // Show toast
  showToast('Order Sent! I will contact you on WhatsApp');

  // Open WhatsApp in new tab
  window.open(waLink, '_blank');

  // Submit to FormSubmit.co via fetch (no redirect) so email goes to raviharasankalpa27@gmail.com
  const formData = new FormData(orderForm);
  fetch(orderForm.action, { method:'POST', body:formData, headers:{'Accept':'application/json'} })
    .then(()=>{ 
      // also trigger mailto after 400ms for local mail client
      setTimeout(()=>{ window.location.href = mailto; }, 400);
      orderForm.reset();
    })
    .catch(()=>{
      // if fetch fails, still do mailto + submit natively
      window.location.href = mailto;
      orderForm.submit();
    });
});

// --- GSAP PREMIUM SCROLL ANIMATIONS ---
function initAnimations(){
  // Hero
  gsap.from('.badge', { y:16, opacity:0, duration:.8, ease:'power3.out', delay:.1 });
  gsap.from('.hero-h1', { y:40, opacity:0, duration:1, ease:'power3.out', delay:.2 });
  gsap.from('.hero-p', { y:24, opacity:0, duration:.9, ease:'power3.out', delay:.35 });
  gsap.from('.hero-btns', { y:20, opacity:0, duration:.8, ease:'power3.out', delay:.5 });
  gsap.from('.hero-stats', { y:20, opacity:0, duration:.8, ease:'power3.out', delay:.6 });
  gsap.from('.dashboard-wrap', { y:60, opacity:0, scale:.96, duration:1.2, ease:'power3.out', delay:.4 });

  // Section reveals
  gsap.utils.toArray('.section-head').forEach(head=>{
    gsap.from(head, {
      scrollTrigger:{ trigger:head, start:'top 85%' },
      y:30, opacity:0, duration:.8, ease:'power3.out'
    });
  });

  gsap.utils.toArray('.skill-box').forEach((box,i)=>{
    gsap.from(box, {
      scrollTrigger:{ trigger:box, start:'top 90%' },
      y:30, opacity:0, duration:.6, delay:i*0.06, ease:'power2.out'
    });
  });

  gsap.utils.toArray('.service-card').forEach((card,i)=>{
    gsap.from(card, {
      scrollTrigger:{ trigger:card, start:'top 90%' },
      y:36, opacity:0, duration:.7, delay:i*0.07, ease:'power3.out'
    });
  });

  gsap.utils.toArray('.demo-card').forEach((card,i)=>{
    gsap.from(card, {
      scrollTrigger:{ trigger:card, start:'top 88%' },
      y:50, opacity:0, duration:.8, delay:i*0.08, ease:'power3.out'
    });
  });

  gsap.utils.toArray('.pricing-card').forEach((card,i)=>{
    gsap.from(card, {
      scrollTrigger:{ trigger:card, start:'top 88%' },
      y:40, opacity:0, scale:.98, duration:.8, delay:i*0.1, ease:'power3.out'
    });
  });

  gsap.from('.contact-left', {
    scrollTrigger:{ trigger:'.contact-grid', start:'top 75%' },
    x:-30, opacity:0, duration:.9, ease:'power3.out'
  });
  gsap.from('.contact-form', {
    scrollTrigger:{ trigger:'.contact-grid', start:'top 75%' },
    x:30, opacity:0, duration:.9, ease:'power3.out', delay:.15
  });
}

// --- Smooth scroll for demo button with offset ---
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const id = this.getAttribute('href');
    if(id.length > 1){
      const target = document.querySelector(id);
      if(target){
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior:'smooth' });
      }
    }
  });
});