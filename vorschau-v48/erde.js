/* Scharfe Erde (nach Vorlage „Earth“ von VGPU): live auf der Grafikkarte berechnet, deshalb in jeder Größe scharf.
   Kontinente, Meer mit Glanz, Wolken, Lichter auf der Nachtseite. Kein Leuchten nach außen. Sitzt genau auf der Kugel des Kontakts. */
(function(){
var VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS=["precision highp float;uniform vec2 res;uniform vec3 kug;uniform float t;",
"float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}",
"float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);",
"return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}",
"float fb(vec3 p,int o){float v=0.,a=.5;for(int i=0;i<8;i++){if(i>=o)break;v+=a*n3(p);p=p*2.02+vec3(1.7,9.2,3.1);a*=.5;}return v;}",
"void main(){vec2 q=gl_FragCoord.xy;q.y=res.y-q.y;vec2 d=(q-kug.xy)/kug.z;float r2=dot(d,d);if(r2>1.){gl_FragColor=vec4(0.);return;}",
"float z=sqrt(1.-r2);vec3 n=vec3(d.x,-d.y,z);",
"float a=t*.04,ct=cos(.35),st=sin(.35);vec3 s=vec3(n.x,n.y*ct-n.z*st,n.y*st+n.z*ct);s=vec3(s.x*cos(a)+s.z*sin(a),s.y,-s.x*sin(a)+s.z*cos(a));",
"int o=kug.z>900.?8:kug.z>350.?7:6;",
"float kont=fb(s*1.6+3.,o)+.35*fb(s*5.3,o)-.12;float land=smoothstep(.49,.53,kont);",
"float tief=smoothstep(.2,.49,kont);vec3 meer=mix(vec3(.02,.07,.2),vec3(.06,.26,.45),tief);",
"float b=fb(s*7.+11.,o);vec3 boden=mix(vec3(.16,.33,.13),vec3(.52,.45,.28),smoothstep(.45,.7,b));boden=mix(boden,vec3(.36,.3,.2),smoothstep(.6,.8,fb(s*14.,o))*.5);",
"float pol=smoothstep(.72,.86,abs(s.y)+.06*fb(s*9.,4));vec3 col=mix(meer,boden,land);col=mix(col,vec3(.92,.95,.98),pol);",
"float wo=smoothstep(.52,.78,fb(s*3.1+vec3(t*.006,0.,0.),o)+.15*fb(s*12.,5));",
"vec3 L=normalize(vec3(-.55,.35,.75));float dif=dot(n,L);float tag=smoothstep(-.12,.25,dif);",
"vec3 hal=normalize(L+vec3(0.,0.,1.));float spec=pow(max(dot(n,hal),0.),60.)*(1.-land)*(1.-wo)*.55;",
"vec3 c=col*(.04+1.05*max(dif,0.))+spec;c=mix(c,vec3(1.)*(.06+1.*max(dif,0.)),wo*.85);",
"float stadt=land*(1.-pol)*smoothstep(.62,.8,fb(s*22.,o))*(1.-tag)*(1.-wo);c+=vec3(1.,.78,.45)*stadt*.9;",
"c+=vec3(.25,.45,.85)*pow(1.-z,2.5)*.35*tag;c*=mix(.55,1.,pow(z,.35));",
"float kante=1.-smoothstep(1.-1.6/kug.z,1.,sqrt(r2));gl_FragColor=vec4(c*kante,kante);}"].join("\n");
var cv,gl,U={},hero,ball,t0=performance.now(),ok=false;
function bau(){hero=document.querySelector("section.ic-hero");ball=hero&&hero.querySelector(".ic-ball");if(!ball)return false;
 cv=document.createElement("canvas");cv.className="erde-cv";ball.parentNode.insertBefore(cv,ball.nextSibling);
 gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return true;
 function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));gl=null;return true}
 gl.useProgram(pr);var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var l=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 ["res","kug","t"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});ok=true;return true}
function lauf(z){requestAnimationFrame(lauf);if(!cv&&!bau())return;if(!ok)return;
 var tr=hero.parentElement.getBoundingClientRect(),vh=innerHeight;if(tr.bottom<0||tr.top>vh){return}
 var e=parseFloat(hero.style.getPropertyValue("--auf-e"))||0,op=1-(function(v){v=Math.min(1,Math.max(0,(v-.82)/.18));return v*v*(3-2*v)})(e);
 cv.style.opacity=op.toFixed(3);
 var r=ball.getBoundingClientRect(),hr=hero.getBoundingClientRect(),cx=r.left+r.width/2-hr.left,cy=r.top+r.height/2-hr.top,R=r.width/2,ar=parseFloat(hero.style.getPropertyValue('--auf-r'))||0;
 if(ar>0){R=ar/.995;cx=parseFloat(hero.style.getPropertyValue('--auf-x'))||cx;cy=parseFloat(hero.style.getPropertyValue('--auf-y'))||cy}
 if(R<2||op<=0)return;
 window.__sternPunkt={x:cx+hr.left,y:cy+hr.top};
 var d=Math.min(2,devicePixelRatio||1);if(R*2*d>2600)d=Math.max(1,2600/(R*2));
 var W=Math.round(hero.clientWidth*d),H=Math.round(hero.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform2f(U.res,W,H);gl.uniform3f(U.kug,cx*d,cy*d,R*d);gl.uniform1f(U.t,(z-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3)}
requestAnimationFrame(lauf)})();
