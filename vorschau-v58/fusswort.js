/* v49: Fußzeile – großes „ERGUN.“ wie in der Vorlage „Letterform Hero“ (nur das Wort): so breit wie die Seite, die Buchstaben sind Fenster,
   darin ziehen Wolken über blauen Himmel wie beim Titel am Anfang. Beim Hereinscrollen wischt der Himmel von links nach rechts durch die Buchstaben,
   die Maus verschiebt den Blick leicht wie durch ein echtes Fenster. Dahinter das All. */
(function(){
function bau(){var f=document.querySelector("footer.ergun-jagd");if(!f)return false;if(f.querySelector(".lfw"))return true;
 var w=document.createElement("div");w.className="lfw";w.setAttribute("aria-hidden","true");
 w.innerHTML='<span class="lfw-stapel"><span class="lfw-geist">ERGUN.</span><span class="lfw-wolke">ERGUN.</span></span><span class="lfw-mass">ERGUN.</span>';
 f.insertBefore(w,f.firstChild);
 var mass=w.querySelector(".lfw-mass");
 var kasten=null;
 /* Sitzt genau im Wortkasten der Vorlage (dort, wo der Schwung schreibt) und füllt ihn in der Breite */
 function fit(){var b=mass.getBoundingClientRect().width;if(!b)return;var sw=f.querySelector(".whf-swash"),bw=f.clientWidth*.92,bh=f.clientHeight*.3,bx=f.clientWidth*.04,by=f.clientHeight*.35;
  if(sw&&sw.style.width){var m=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(sw.style.transform||"");bw=parseFloat(sw.style.width);bh=parseFloat(sw.style.height);if(m){bx=parseFloat(m[1]);by=parseFloat(m[2])}}
  var k=bx+"|"+by+"|"+bw+"|"+bh;if(k===kasten)return;kasten=k;
  w.style.left=bx+"px";w.style.top=by+"px";w.style.width=bw+"px";w.style.height=bh+"px";
  var fs=Math.min(bh*1.05,bw/b*100);w.style.setProperty("--lfw-fs",fs.toFixed(1)+"px")}
 (function wach(){fit();setTimeout(wach,700)})();
 fit();if(document.fonts)document.fonts.ready.then(fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(f);else addEventListener("resize",fit);
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){document.documentElement.classList.toggle("lfw-ende",x.isIntersecting);if(x.isIntersecting&&x.intersectionRatio>.25){w.classList.add("lfw-an")}/* v50s: bleibt aufgebaut, läuft beim Zurückscrollen nicht rückwärts */})},{threshold:[0,.25,.5]});io.observe(w)}else w.classList.add("lfw-an");
 if(!matchMedia("(hover: none)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var raf=0;
  f.addEventListener("pointermove",function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);
   raf=requestAnimationFrame(function(){w.style.setProperty("--lfw-px",(-x*18).toFixed(1)+"px");w.style.setProperty("--lfw-py",(-y*12).toFixed(1)+"px")})})}
 return true}
(function warte(){if(!bau())setTimeout(warte,500);else{var c=document.querySelector("footer.ergun-jagd .whf-cutout");if(c&&c.getAttribute("src").indexOf("reiter-breit")<0)c.src="bilder/footer/reiter-breit.webp"}})()})();
