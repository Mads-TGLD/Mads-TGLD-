// script.js
const animatedElems = document.querySelectorAll('.slide-left, .slide-right, .slide-up, .rotate-in, .zoom-in, .fade-in');
function revealScroll(){
const trigger = window.innerHeight * 0.8;
animatedElems.forEach(el => {
const rect = el.getBoundingClientRect();
if(rect.top < trigger && rect.bottom > 0){
el.classList.add('visible');
} else {
el.classList.remove('visible');
}
});
}
window.addEventListener('scroll', revealScroll);
window.addEventListener('load', () => { document.body.classList.add('loaded'); revealScroll(); });