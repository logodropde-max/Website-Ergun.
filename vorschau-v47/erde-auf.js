/* Erde geht auf (wie der Punkt am Anfang): Die Erde selbst wird groß, ihre Oberfläche blendet weich aus,
   und in genau ihrem Kreis erscheint der helle Verlauf mit dem Formular. Fortschritt kommt aus der Lage des Kontakt-Abschnitts. */
(function(){
  var q=function(s){return document.querySelector(s)};
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function lauf(){
    var tr=q('.ic-track'),hero=q('section.ic-hero'),ball=q('.ic-ball'),globe=q('.ic-globe');
    if(tr&&hero&&ball){
      var vh=window.innerHeight,vw=window.innerWidth,top=tr.getBoundingClientRect().top;
      var p=Math.min(1,Math.max(0,(-top-vh*.95)/(vh*.6)));
      var e=ease(p),sk0=parseFloat(ball.style.scale)||1,b=ball.getBoundingClientRect(),h=hero.getBoundingClientRect();
      var cx=b.left+b.width/2-h.left,cy=b.top+b.height/2-h.top,r0=b.width/2/sk0;
      var weit=Math.hypot(Math.max(cx,vw-cx),Math.max(cy,vh-cy))+40;
      var r=p<=0?0:r0+(weit-r0)*e;
      ball.style.scale=p<=0?'1':(r/r0).toFixed(4);
      hero.style.setProperty('--auf-r',(r*.995).toFixed(1)+'px');
      hero.style.setProperty('--auf-x',cx.toFixed(1)+'px');
      hero.style.setProperty('--auf-y',cy.toFixed(1)+'px');
      if(globe){globe.style.opacity=(1-Math.min(1,e*1.5)).toFixed(3)}
      var of=p>.85?'1':'0';if(hero.dataset.offen!==of)hero.dataset.offen=of;
    }
    requestAnimationFrame(lauf);
  }
  requestAnimationFrame(lauf);
})();
