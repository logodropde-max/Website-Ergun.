/* v49: Erde aus echten NASA-Bildern (Blue Marble Tag, Lichter der Nacht, Wassermaske), live auf der Grafikkarte gezeichnet.
   Weiches Sonnenlicht von links oben, Glanz nur auf dem Meer, Stadtlichter auf der Nachtseite, dünne Lufthülle nur innen am Rand, kein Leuchten nach außen.
   Bis die Bilder geladen sind, zeichnet sie die bisherige berechnete Erde. Sitzt genau auf der Kugel des Kontakts. */
(function(){
var VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
var FS0=["precision highp float;uniform vec2 res;uniform vec3 kug;uniform float t;",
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
var FS1=function(lod){return [lod?"#extension GL_EXT_shader_texture_lod : enable":"","precision highp float;uniform vec2 res;uniform vec3 kug;uniform float t,mip,loch;uniform sampler2D tag,nacht,wasser;",
"#define TX(s,u) "+(lod?"texture2DLodEXT(s,u,mip)":"texture2D(s,u)"),
"void main(){vec2 q=gl_FragCoord.xy;q.y=res.y-q.y;vec2 d=(q-kug.xy)/kug.z;float r2=dot(d,d);if(r2>1.){gl_FragColor=vec4(0.);return;}",
"float z=sqrt(1.-r2);vec3 n=vec3(d.x,-d.y,z);",
"float a=t*.035-.45,ct=cos(-.38),st=sin(-.38);vec3 s=vec3(n.x,n.y*ct-n.z*st,n.y*st+n.z*ct);s=vec3(s.x*cos(a)+s.z*sin(a),s.y,-s.x*sin(a)+s.z*cos(a));",
"vec2 uv=vec2(atan(s.x,s.z)*.1591549+.5,.5-asin(clamp(s.y,-1.,1.))*.3183099);",
"vec3 tg=TX(tag,uv).rgb;tg=pow(tg,vec3(1.08));float gr=dot(tg,vec3(.299,.587,.114));tg=mix(vec3(gr),tg,1.18);",
"vec3 na=TX(nacht,uv).rgb;float wa=TX(wasser,uv).g;",
"vec3 L=normalize(vec3(-.62,.38,.69));float dif=dot(n,L);float hell=smoothstep(-.18,.32,dif);",
"vec3 sonne=vec3(1.,.97,.92);vec3 c=tg*sonne*(.012+.92*pow(max(dif,0.),1.05));",
"vec3 hal=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(n,hal),0.),80.)*wa;c+=vec3(1.,.93,.8)*sp*.28+vec3(.55,.7,.9)*pow(max(dot(n,hal),0.),8.)*wa*.06*hell;",
"float licht=max(na.r,max(na.g,na.b));licht=smoothstep(.16,.62,licht);c+=vec3(1.,.74,.42)*licht*(1.-hell)*1.05*(1.-wa);",
"c=mix(c,c*vec3(.86,.9,1.06),1.-hell);",
"float rand=pow(1.-z,2.6);c+=vec3(.32,.56,1.)*rand*.55*smoothstep(-.25,.4,dif);c=mix(c,vec3(.36,.6,1.)*hell,rand*rand*.35);",
"c*=mix(.45,1.,pow(z,.4));",
"float rr=sqrt(r2);float kante=1.-smoothstep(1.-1.6/kug.z,1.,rr);",
"","float L2=loch*1.3;float wel=sin(atan(d.y,d.x)*5.+t*.4)*.025+sin(atan(d.y,d.x)*9.-t*.3)*.015;float zu=smoothstep(L2-.3,L2,rr+wel);","float saum=(1.-smoothstep(0.,.09,abs(rr+wel-(L2-.15))))*step(.001,loch)*(1.-loch);c+=vec3(.55,.7,1.)*saum*.35;","kante*=zu;gl_FragColor=vec4(c*kante,kante);}"].join("\n")};
var cv,gl,P0=null,P1=null,U0={},U1={},hero,ball,t0=performance.now(),ok=false,tex=null,texW=4096,lodExt=null,laden=false;
var handy=matchMedia("(pointer: coarse), (max-width: 820px)").matches;
function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o}
function prog(fs,U,namen){var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(pr,0,"p");gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));return null}namen.forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});return pr}
function bau(){hero=document.querySelector("section.ic-hero");ball=hero&&hero.querySelector(".ic-ball");if(!ball)return false;
 cv=document.createElement("canvas");cv.className="erde-cv";ball.parentNode.insertBefore(cv,ball.nextSibling);
 gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return true;
 lodExt=gl.getExtension("EXT_shader_texture_lod");
 P0=prog(FS0,U0,["res","kug","t"]);if(!P0){gl=null;return true}
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);ok=true;return true}
function bild(src,cb){var im=new Image();im.decoding="async";im.onload=function(){cb(im)};im.onerror=function(){cb(null)};im.src=src}
function ladeBilder(){if(laden||!gl)return;laden=true;var gross=!handy&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096;texW=gross?4096:2048;
 var q=["bilder/berg/erde-tag-"+(gross?"4k":"2k")+".webp","bilder/berg/erde-nacht-"+(handy?"1k":"2k")+".webp","bilder/berg/erde-wasser-1k.webp"],fertig=[],n=0;
 q.forEach(function(src,i){bild(src,function(im){fertig[i]=im;if(++n<3)return;if(!fertig[0]||!fertig[1]||!fertig[2])return;
  tex=fertig.map(function(im,j){var tx=gl.createTexture();gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,tx);
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   var an=gl.getExtension("EXT_texture_filter_anisotropic");if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return tx});
  P1=prog(FS1(!!lodExt),U1,["res","kug","t","mip","loch","tag","nacht","wasser"]);if(P1){gl.useProgram(P1);gl.uniform1i(U1.tag,0);gl.uniform1i(U1.nacht,1);gl.uniform1i(U1.wasser,2)}})})}
setTimeout(function(){var f=function(){if(!gl&&!bau())return setTimeout(f,800);ladeBilder()};(window.requestIdleCallback||setTimeout)(f,{timeout:3000})},2500);
function lauf(z){requestAnimationFrame(lauf);if(!cv&&!bau())return;if(!ok)return;
 var tr=hero.parentElement.getBoundingClientRect(),vh=innerHeight;if(tr.top<vh*3)ladeBilder();if(tr.bottom<0||tr.top>vh){return}
 var e=parseFloat(hero.style.getPropertyValue("--auf-e"))||0,op=1-(function(v){v=Math.min(1,Math.max(0,(v-.93)/.07));return v*v*(3-2*v)})(e),lo=(function(v){v=Math.min(1,Math.max(0,(v-.28)/.66));return v*v*(3-2*v)})(e);
 cv.style.opacity=op.toFixed(3);
 var r=ball.getBoundingClientRect(),hr=hero.getBoundingClientRect(),cx=r.left+r.width/2-hr.left,cy=r.top+r.height/2-hr.top,R=r.width/2,ar=parseFloat(hero.style.getPropertyValue('--auf-r'))||0;
 if(ar>0){R=ar/.995;cx=parseFloat(hero.style.getPropertyValue('--auf-x'))||cx;cy=parseFloat(hero.style.getPropertyValue('--auf-y'))||cy}
 if(R<2||op<=0)return;
 window.__sternPunkt={x:cx+hr.left,y:cy+hr.top};
 var d=Math.min(2,devicePixelRatio||1);if(R*2*d>2600)d=Math.max(1,2600/(R*2));
 var W=Math.round(hero.clientWidth*d),H=Math.round(hero.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 if(P1){gl.useProgram(P1);gl.uniform2f(U1.res,W,H);gl.uniform3f(U1.kug,cx*d,cy*d,R*d);gl.uniform1f(U1.t,(z-t0)/1000);
  gl.uniform1f(U1.loch,lo);gl.uniform1f(U1.mip,Math.max(0,Math.log2(texW/6.2832/Math.max(1,R*d))));}
 else{gl.useProgram(P0);gl.uniform2f(U0.res,W,H);gl.uniform3f(U0.kug,cx*d,cy*d,R*d);gl.uniform1f(U0.t,(z-t0)/1000)}
 gl.drawArrays(gl.TRIANGLES,0,3)}
requestAnimationFrame(lauf)})();
