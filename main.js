(function(){
var b=document.getElementById('burger'),m=document.getElementById('mnav'),f=document.getElementById('floatcall');
function setMenu(open){if(!b||!m)return;m.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false');b.setAttribute('aria-label',open?'Close menu':'Open menu');document.documentElement.style.overflow=open?'hidden':'';}
if(b){b.addEventListener('click',function(){setMenu(!m.classList.contains('open'));});}
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
if(m){m.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false);});}
var ft=document.querySelector('.site-footer'),nearFoot=false;
if(f){
if('IntersectionObserver' in window&&ft){new IntersectionObserver(function(es){nearFoot=es[0].isIntersecting;upd();}).observe(ft);}
window.addEventListener('scroll',upd,{passive:true});
function upd(){f.classList.toggle('on',window.scrollY>420&&!nearFoot);}
upd();
}
})();
