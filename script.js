const entryAnimation = document.querySelector('#entry-animation');
const entryVideo = document.querySelector('#entry-video');

if (entryAnimation && entryVideo) {
  document.body.classList.add('entry-playing');
  let closed = false;
  const closeEntry = () => {
    if (closed) return;
    closed = true;
    entryAnimation.classList.add('done');
    document.body.classList.remove('entry-playing');
  };
  entryVideo.playbackRate = 3;
  entryVideo.addEventListener('ended', closeEntry, { once: true });
  entryVideo.addEventListener('error', closeEntry, { once: true });
  entryVideo.play().catch(closeEntry);
  setTimeout(closeEntry, 2200);
}

document.querySelectorAll('.filters button').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
    button.classList.add('active');
    const filter=button.dataset.filter;
    document.querySelectorAll('.menu-item').forEach(item=>{
      item.classList.toggle('hidden',filter !== 'all' && item.dataset.category !== filter);
    });
  });
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.site-header nav a')];
addEventListener('scroll',()=>{
  let current='';
  sections.forEach(section=>{ if(scrollY >= section.offsetTop-180) current=section.id; });
  navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href') === `#${current}`));
},{passive:true});
