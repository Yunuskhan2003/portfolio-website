// Simple interactive behaviors: theme toggle, nav toggle, smooth scroll, typing effect, progress anim
document.addEventListener('DOMContentLoaded', function(){
  // Elements
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  // Load saved theme
  if(localStorage.getItem('theme') === 'dark'){
    body.classList.add('dark');
    themeIcon.className = 'bx bx-sun';
  }

  // Theme toggle
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    themeIcon.className = isDark ? 'bx bx-sun' : 'bx bx-moon';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Nav toggle for mobile
  navToggle.addEventListener('click', ()=>{
    navLinks.classList.toggle('show');
  });

  // Smooth scroll & active link
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav
        navLinks.classList.remove('show');
      }
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', ()=>{
    let scrollY = window.pageYOffset;
    sections.forEach(sec => {
      const top = sec.offsetTop - 80;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector('.nav-link[href="#'+id+'"]');
      if(scrollY >= top && scrollY < top + height){
        navLinkItems.forEach(i=>i.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  });

  // Typing effect
  const phrases = ['Engineering Student','Aspiring Full Stack Developer','Frontend Enthusiast'];
  let pi = 0, ci = 0, forward = true;
  const typingEl = document.getElementById('typing');
  function tick(){
    const text = phrases[pi];
    if(forward){
      ci++;
      if(ci>text.length){ forward=false; setTimeout(tick,1200); return; }
    } else {
      ci--;
      if(ci===0){ forward=true; pi=(pi+1)%phrases.length; setTimeout(tick,400); return; }
    }
    typingEl.textContent = text.slice(0,ci);
    setTimeout(tick, forward?80:30);
  }
  tick();

  // Animate progress bars when skills visible
  const skills = document.querySelectorAll('.progress span');
  const skillsSection = document.getElementById('skills');
  function animateSkills(){
    skills.forEach(s => {
      const w = s.style.width;
      s.style.width = '0%';
      setTimeout(()=> s.style.width = w, 200);
    });
  }
  // detect when skills near viewport
  function isInViewport(el){
    const rect = el.getBoundingClientRect();
    return rect.top <= (window.innerHeight || document.documentElement.clientHeight) - 80;
  }
  window.addEventListener('scroll', ()=>{
    if(isInViewport(skillsSection)) animateSkills();
  });
  // initial check
  if(isInViewport(skillsSection)) animateSkills();
});
