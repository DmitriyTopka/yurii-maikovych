(function(){
  var N=10,i=0,img=document.getElementById('slide');
  var lb=document.getElementById('lb'),lbi=document.getElementById('lb-img');
  function open(s,a){lbi.src=s;lbi.alt=a||'';lb.showModal()}
  lb.querySelector('.close').onclick=function(){lb.close()};
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  document.querySelectorAll('.card').forEach(function(c){c.onclick=function(){open(c.dataset.full,c.querySelector('img').alt)}});
  document.querySelectorAll('.copy').forEach(function(b){b.onclick=function(){var t=b.textContent;navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Скопійовано';setTimeout(function(){b.textContent=t},1500)})}});
  // поява блоків при прокрутці
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var els=document.querySelectorAll('.head,.lead,.map a,.work,.card,.note,.bio,.deck,.video>*,.banner,.page-head h1,.chips,.contacts>*');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('reveal');t.style.transitionDelay=''},1100)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){
      var sib=el.parentElement?[].indexOf.call(el.parentElement.children,el):0;
      el.classList.add('reveal');el.style.transitionDelay=Math.min(sib,5)*70+'ms';io.observe(el);
    });
  }
  if(!img)return;
  var cnt=document.getElementById('counter'),th=document.getElementById('thumbs');
  function src(k){return 'assets/slides/slide'+String(k+1).padStart(2,'0')+'.jpg'}
  for(var k=0;k<N;k++){
    var b=document.createElement('button');b.setAttribute('aria-label','Слайд '+(k+1));
    b.innerHTML='<img src="'+src(k)+'" alt="" loading="lazy" width="112" height="63">';
    b.onclick=(function(k){return function(){go(k)}})(k);th.appendChild(b);
  }
  function go(k){i=(k+N)%N;img.src=src(i);img.alt='Слайд '+(i+1)+' з '+N;cnt.textContent=(i+1)+' / '+N;
    [].forEach.call(th.children,function(b,j){b.setAttribute('aria-current',j===i)});
    th.children[i].scrollIntoView({block:'nearest',inline:'nearest'});}
  document.getElementById('prev').onclick=function(){go(i-1)};
  document.getElementById('next').onclick=function(){go(i+1)};
  document.getElementById('report').addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
  th.children[0].setAttribute('aria-current','true');

  img.onclick=function(){open(img.src,img.alt)};
})();
