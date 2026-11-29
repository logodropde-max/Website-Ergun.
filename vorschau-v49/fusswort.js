/* v49: Fußzeile – großes „ERGUN.“ wie in der Vorlage „Letterform Hero“ (nur das Wort): so breit wie die Seite, die Buchstaben sind Fenster,
   darin ziehen Wolken über blauen Himmel wie beim Titel am Anfang. Beim Hereinscrollen wischt der Himmel von links nach rechts durch die Buchstaben,
   die Maus verschiebt den Blick leicht wie durch ein echtes Fenster. Dahinter das All. */
(function(){
function bau(){var f=document.querySelector("footer.ergun-jagd");if(!f)return false;if(f.querySelector(".lfw"))return true;
 var w=document.createElement("div");w.className="lfw";w.setAttribute("aria-hidden","true");
 w.innerHTML='<span class="lfw-stapel"><span class="lfw-geist">ERGUN.</span><span class="lfw-wolke">ERGUN.</span></span><span class="lfw-mass">ERGUN.</span>';
 f.insertBefore(w,f.firstChild);
 var mass=w.querySelector(".lfw-mass");
 function fit(){var b=mass.getBoundingClientRect().width;if(!b)return;var ziel=f.clientWidth*.92;var fs=Math.min(f.clientHeight*.46,ziel/b*100);w.style.setProperty("--lfw-fs",fs.toFixed(1)+"px")}
 fit();if(document.fonts)document.fonts.ready.then(fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(f);else addEventListener("resize",fit);
 if("IntersectionObserver" in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){document.documentElement.classList.toggle("lfw-ende",x.isIntersecting);if(x.isIntersecting&&x.intersectionRatio>.25){w.classList.add("lfw-an")}else if(!x.isIntersecting){w.classList.remove("lfw-an")}})},{threshold:[0,.25,.5]});io.observe(w)}else w.classList.add("lfw-an");
 if(!matchMedia("(hover: none)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var raf=0;
  f.addEventListener("pointermove",function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(raf);
   raf=requestAnimationFrame(function(){w.style.setProperty("--lfw-px",(-x*18).toFixed(1)+"px");w.style.setProperty("--lfw-py",(-y*12).toFixed(1)+"px")})})}
 return true}
(function warte(){if(!bau())setTimeout(warte,500)})()})();
