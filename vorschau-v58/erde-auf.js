/* v49f: Erde wie Vorlage „Inversion Circle Scroll Animation“: Phase 1 steigt sie von unten in die Mitte (macht das Bundle, Power4 InOut),
   Phase 2 wächst sie immer schneller (ease-in², wie die Vorlage), bis sie das ganze Bild füllt – die Schrift in ihr wird dunkel (Ebene .ic-inv in erde.js).
   Ihre Farbe geht dabei unmerklich ins All über (kein Loch, kein Rand); danach erscheint das Formular auf den Sternen. */
(function(){
  var q=function(s){return document.querySelector(s)};
  function k(v){return v<0?0:v>1?1:v}
  function lauf(){
    var tr=q('.ic-track'),hero=q('section.ic-hero'),ball=q('.ic-ball');
    if(tr&&hero&&ball){
      var vh=window.innerHeight,vw=window.innerWidth,y=-tr.getBoundingClientRect().top;
      var p2=k((y-vh*1.0)/(vh*.7)),p3=k((y-vh*1.75)/(vh*.45));/* v49w: Aufstieg dauert doppelt so lang (wie „Design That Moves“) */
      var b=ball.getBoundingClientRect(),h=hero.getBoundingClientRect();
      var cx=b.left+b.width/2-h.left,cy=b.top+b.height/2-h.top,r0=b.width/2;
      /* v49z: Erde wächst nicht mehr – immer die echte Lage der Kugel nehmen (kein Zwischenspeicher, sonst bleibt sie beim Springen unten hängen) */
      var weit=Math.hypot(Math.max(cx,vw-cx),Math.max(cy,vh-cy));
      /* v49n: kein Reinzoomen mehr – die Erde wird nur etwas größer und bleibt eine Kugel */
      var sm2=function(t){t=t<0?0:t>1?1:t;return t*t*(3-2*t)},e=sm2(p2),r=r0;
      hero.style.setProperty('--auf-r',(r*.995).toFixed(1)+'px');
      hero.style.setProperty('--auf-x',cx.toFixed(1)+'px');hero.style.setProperty('--auf-y',cy.toFixed(1)+'px');
      /* Farbe wechselt unmerklich: die Erde geht beim Wachsen weich ins All über, ganz durchsichtig genau wenn sie das Bild füllt */
      var f=sm2(p3/.6);
      hero.style.setProperty('--auf-e',e.toFixed(4));hero.style.setProperty('--auf-f',f.toFixed(4));hero.style.setProperty('--auf-l',f.toFixed(4));
      var of='0';/* v49o: kein Formular mehr in der Erde – Kontakt kommt ganz unten */if(hero.dataset.offen!==of)hero.dataset.offen=of;
    }
    requestAnimationFrame(lauf);
  }
  requestAnimationFrame(lauf);
})();
