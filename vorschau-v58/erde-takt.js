/* v57: Takt im All. Nach dem Flug durch den Punkt landet man direkt im All und sieht die Erde schon unten am Rand.
   Beim Weiterscrollen steigt sie in die Mitte, dabei kommt die Überschrift, zuletzt der Knopf zum Weitermachen. */
(function(){
  function k(v){return v<0?0:v>1?1:v}
  function sm(a,b,v){v=k((v-a)/(b-a));return v*v*(3-2*v)}
  var altM="",altA="",altB="";
  function lauf(){
    requestAnimationFrame(lauf);
    var tr=document.querySelector('.ic-track'),hero=document.querySelector('.ac-hero'),ic=document.querySelector('section.ic-hero');
    if(!tr||!hero||!ic)return;
    var ih=innerHeight,uPx=(hero.offsetHeight-ih)/7,ende=uPx*5.3+ih*1.15+4;
    var mt=parseFloat(getComputedStyle(tr).marginTop)||0,natur=tr.getBoundingClientRect().top+scrollY-mt;
    var m=Math.max(0,Math.round(ende-natur))+"px";
    if(m!==altM){altM=m;tr.style.setProperty('margin-top',m,'important')}
    var C=-tr.getBoundingClientRect().top,p=window.__VH?window.__VH():ih,auf=k(C/(p*1.1));
    var a=sm(.35,.75,auf).toFixed(3),b=sm(.82,1,auf).toFixed(3);
    if(a!==altA){altA=a;ic.style.setProperty('--takt-a',a)}
    if(b!==altB){altB=b;ic.style.setProperty('--takt-b',b)}
  }
  requestAnimationFrame(lauf);
})();
