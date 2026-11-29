/* Himmel nach den Wolken: Vorlage „Shader Sky“ (21st, radiumcoders, MIT), Shader unverändert übernommen.
   Ein Canvas, der zwischen weißer Fläche (.mg-stage) und Kontakt (.ic-hero) wandert. Beim Scrollen ins All wird er dunkelblau (Vorlage „Scroll Background“), dann übernehmen die Sterne. */
(function(){
var FS="precision highp float;\nuniform vec2 u_resolution;uniform float u_time;uniform float u_speed;uniform float u_coverage;uniform float u_intensity;uniform float u_amount;uniform float u_scale;uniform float u_variation;\nuniform vec3 u_c1;uniform vec3 u_c2;uniform vec3 u_c3;uniform vec3 u_c4;uniform vec2 u_mouse;uniform sampler2D u_noise;\nconst float BASE = 1.0;const float TOP = 1.9;const float FAR = 34.0;const int STEPS = 36;const int LIGHT_STEPS = 3;const float TILT = 0.46;\nfloat hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}\nfloat noise2(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);return texture2D(u_noise,(i+f+0.5)/256.0).x;}\nfloat noise3(vec3 p){vec3 i=floor(p);vec3 f=fract(p);f=f*f*(3.0-2.0*f);vec2 uv=i.xy+vec2(37.0,239.0)*i.z+f.xy;vec2 rg=texture2D(u_noise,(uv+0.5)/256.0).yx;return mix(rg.x,rg.y,f.z);}\nfloat luma(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}\nfloat phaseHG(float mu,float g){float g2=g*g;return (1.0-g2)/pow(1.0+g2-2.0*g*mu,1.5);}\nfloat coverageAt(vec2 xz){float weather=noise2(xz*mix(0.14,0.32,u_amount)+13.7);float cov=mix(0.22,0.72,u_coverage);return clamp(cov+(weather-0.5)*mix(1.0,0.55,u_amount),0.0,1.0);}\nfloat density(vec3 q,float hf,float cov,float t,float fine){float shape=smoothstep(0.0,0.14,hf)*(1.0-smoothstep(0.35,1.0,hf));float n=noise3(q)*0.52;n+=noise3(q*2.03+3.1)*0.27;n+=noise3(q*4.07+7.7)*0.14;n+=fine*noise3(q*8.3+1.9)*0.1;n/=0.93+fine*0.1;float d=n*shape;d=clamp((d-(1.0-cov))/max(cov,0.05),0.0,1.0);\n if(fine>0.5&&d>0.0){float e=noise3(q*6.1+vec3(0.0,-t*0.6,0.0));d=clamp(d-e*mix(0.08,0.26,u_variation)*(1.0-d),0.0,1.0);}return d;}\nvoid main(){float aspect=u_resolution.x/max(u_resolution.y,1.0);float t=u_time*u_speed;vec2 uv=gl_FragCoord.xy/u_resolution.xy;\n vec2 s=(uv-0.5)*vec2(aspect,1.0);s+=(u_mouse-0.5)*vec2(0.06,0.03);vec3 dir=normalize(vec3(s.x,s.y+TILT,1.0));vec3 sunDir=normalize(vec3(0.85,0.95,1.0));float mu=dot(dir,sunDir);\n float storm=smoothstep(0.02,-0.12,luma(u_c3)-luma(u_c2));float sunAmt=1.0-storm*0.75;vec3 sunTint=mix(vec3(1.0,0.96,0.88),u_c3,0.3);\n float up=clamp(dir.y,0.0,1.0);vec3 sky=mix(u_c2,u_c1,pow(smoothstep(0.0,0.85,up),0.6));vec3 haze=mix(u_c2,vec3(1.0),0.3*luma(u_c2));sky=mix(sky,haze,exp(-up*9.0)*0.6);\n float glow=pow(max(mu,0.0),8.0)*0.14+pow(max(mu,0.0),120.0)*0.3;sky+=sunTint*glow*sunAmt;\n float freq=mix(2.2,0.9,u_scale);vec3 drift=vec3(t*0.5,0.0,t*0.2);float sigma=mix(10.0,26.0,u_intensity);\n vec3 sunLight=u_c3*mix(1.12,1.0,storm)*mix(vec3(1.0),sunTint,sunAmt*0.5);float phase=mix(phaseHG(mu,-0.2),phaseHG(mu,0.7),0.12);\n vec3 L=vec3(0.0);float T=1.0;float hitAt=0.0;\n if(dir.y>0.02){float t0=BASE/dir.y;if(t0<FAR){float t1=min(TOP/dir.y,t0+5.0);float dt=(t1-t0)/float(STEPS);float tt=t0+dt*hash(gl_FragCoord.xy);\n  for(int i=0;i<STEPS;i++){vec3 p=dir*tt;vec3 q=p*freq+drift;float hf=(p.y-BASE)/(TOP-BASE);float cov=coverageAt(q.xz);float d=cov>0.02?density(q,hf,cov,t,1.0):0.0;\n   if(d>0.003){if(hitAt==0.0)hitAt=tt;float od=0.0;for(int j=0;j<LIGHT_STEPS;j++){vec3 lp=p+sunDir*(0.05+float(j)*0.12);float lh=(lp.y-BASE)/(TOP-BASE);od+=density(lp*freq+drift,lh,cov,t,0.0);}\n    od*=0.12*sigma*0.5;float beer=max(exp(-od),exp(-od*0.25)*0.6);float powder=1.0-exp(-d*5.0);vec3 ambient=mix(u_c4*mix(0.82,0.62,storm),mix(u_c1,u_c3,0.6),hf);\n    vec3 lum=sunLight*beer*phase*mix(1.0,powder,0.35)+ambient*0.72;float dT=exp(-d*sigma*dt);L+=T*(1.0-dT)*lum;T*=dT;if(T<0.02)break;}\n   tt+=dt;}\n  float fog=1.0-exp(-max(hitAt,t0)*0.05);L=mix(L,haze*(1.0-T),fog*0.85);}}\n vec3 col=sky*T+L;col+=(hash(gl_FragCoord.xy+fract(u_time)*91.0)-0.5)*0.008;gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);}\n";
var VS="attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.,1.);}";
var C=[[36,120,200],[142,203,242],[247,251,255],[197,216,236]].map(function(c){return c.map(function(v){return v/255})});
var cv=document.createElement("canvas");cv.className="himmel-cv";var gl=cv.getContext("webgl",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"high-performance"});
if(!gl)return;
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
var ap=gl.getAttribLocation(pr,"a_position");gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
var o=256,T=new Uint8Array(o*o*4),p=573;function r(){p=p+1831565813|0;var x=Math.imul(p^p>>>15,1|p);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}
for(var i=0;i<o*o;i++)T[i*4]=Math.floor(r()*256);
for(var y=0;y<o;y++)for(var x=0;x<o;x++){var H=(y-239&o-1)*o+(x-37&o-1),g=(y*o+x)*4;T[g+1]=T[H*4];T[g+2]=0;T[g+3]=255}
var tx=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,o,o,0,gl.RGBA,gl.UNSIGNED_BYTE,T);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
var U={};["u_noise","u_resolution","u_time","u_speed","u_coverage","u_intensity","u_amount","u_scale","u_variation","u_c1","u_c2","u_c3","u_c4","u_mouse"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
gl.uniform1i(U.u_noise,0);
var zeit=0,letzt=0,mx=.5,my=.5,sx=.5,sy=.5,W=0,Hh=0,wirt=null,ruhe=matchMedia("(prefers-reduced-motion: reduce)");
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});
function k(v){return v<0?0:v>1?1:v}
function lauf(z){requestAnimationFrame(lauf);
 var st=document.querySelector(".mg-stage"),he=document.querySelector(".ic-hero");if(!st||!he)return;
 var vh=innerHeight,tr=he.parentElement.getBoundingClientRect(),mg=document.querySelector(".mg").getBoundingClientRect();
 var imKontakt=tr.top<vh*.5,sicht=(mg.bottom>0&&mg.top<vh)||(tr.top<vh&&tr.bottom>0);
 var ziel=imKontakt?he:st;if(wirt!==ziel){wirt=ziel;ziel.insertBefore(cv,ziel.firstChild)}
 var nacht=parseFloat(getComputedStyle(he).getPropertyValue("--nacht"))||0;
 if(!imKontakt)nacht=0;
 cv.style.filter=nacht>0?"brightness("+(1-.82*nacht).toFixed(3)+") saturate("+(1+.4*nacht).toFixed(3)+")":"none";
 cv.style.opacity=imKontakt?(1-k((nacht-.75)/.25)).toFixed(3):"1";
 var dt=letzt?Math.min(.25,(z-letzt)/1000):0;letzt=z;
 if(!sicht||document.hidden||(imKontakt&&nacht>=.999))return;
 zeit+=dt;
 var e=Math.min(Math.min(devicePixelRatio||1,2),Math.sqrt((matchMedia("(pointer: coarse)").matches?3.2e5:7.2e5)*(window.__himmelQ||1)/(innerWidth*vh)));
 var w=Math.max(1,Math.floor(innerWidth*e)),h=Math.max(1,Math.floor(vh*e));if(w!==W||h!==Hh){W=cv.width=w;Hh=cv.height=h;gl.viewport(0,0,w,h)}
 sx+=(mx-sx)*.03;sy+=(my-sy)*.03;
 gl.uniform2f(U.u_resolution,w,h);gl.uniform1f(U.u_time,zeit);gl.uniform1f(U.u_speed,ruhe.matches?0:.1);gl.uniform1f(U.u_coverage,.5);gl.uniform1f(U.u_intensity,.9);
 gl.uniform1f(U.u_amount,.5);gl.uniform1f(U.u_scale,.4);gl.uniform1f(U.u_variation,.7);
 gl.uniform3f(U.u_c1,C[0][0],C[0][1],C[0][2]);gl.uniform3f(U.u_c2,C[1][0],C[1][1],C[1][2]);gl.uniform3f(U.u_c3,C[2][0],C[2][1],C[2][2]);gl.uniform3f(U.u_c4,C[3][0],C[3][1],C[3][2]);
 gl.uniform2f(U.u_mouse,sx,sy);gl.drawArrays(gl.TRIANGLES,0,6)}
requestAnimationFrame(lauf)})();
