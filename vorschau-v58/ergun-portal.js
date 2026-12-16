/* v49g: Nach den Wolken „ERGUN.“ wie die Vorlage „Animator Title Preloader“ (21st), aber beim Scrollen und schneller:
   1 Blaustift-Skizze mit Hilfslinien zeichnet sich, 2 jeder Buchstabe wird als Umriss nachgezogen und ploppt mit Squash & Stretch rein,
   3 die Buchstaben füllen sich von unten mit dem All (Fenster), oben schreibt sich „Websites von“ mit Breitfeder.
   Dann scrollt man wie bisher durch den Punkt ins All (Vorlage „Glyph Portal“). Ohne Hände, Maskottchen, Korn und Studio-Anzeigen.
   Schrift für Skizze und Handschrift: Hershey Sans/Script (gemeinfrei, über hersheytext, MIT), Daten aus der Vorlage. */
(function(){
var NS="http://www.w3.org/2000/svg",WORT="ERGUN",KICK="Websites von",TINTE="#1b2130",STIFT="#1aa6d9",GEIST="#ef4f7e";
var SCRIPT="8:3947@ :47@ :3;47@ 5F4G5H6G5F|;937: :37: B3@: C3@:|==/6O C/<O 6<D< 5BCB|=>/6L C/;L D7C8D9E8E7D5C4@3<39476788:9;@?BA 789:@>A?BABDAF@G=H9H6G5F4D4C5B6C5D|>G35H :3<5<7;99:7:58566483:3<4?5B5E4G3 CAAB@D@FBHDHFGGEGCEACA|?I;H<I=J<J;I:H:F;D=?E=G;H8H5G4E4C5A6@8?==?<A:B8B6A4?3=4<6<9=?>B@EBGDHFHGFGE 8H6G5E5C6A7@== <9=>>A@DBFDGFGGF|8:594:3;4;5:789|:A/=2:5886<5A5E6J7M8O =2:68:7=6B6G7L8O|9;/<1=4>9>==B;F9I6L2O ;/<2=7=<<A;D9H6L|;<3<? 76A< A67<|??6?H 6?H?|85H4G5F6G6H5J3L|?6?H?|77F6G7H8G7F|=J/0O|=>3;496796<5@5C6F7G9H;H>G@EBBC?D;D8C5B4@3>3 >3<4:6897<6@6C7F9H ;H=G?EABB?C;C8B5@3|=>79H @3:H @3=6:889 ?6;889|=97:899888795:4=3@3C4D6D8C:A<>>:@7B5D3H @3B4C6C8B:@<:@ 4F5E7E<G?GAFBD 7E<H?HAGBD|=97:899888795:4=3@3C4D6D8C:@<== @3B4C6C8B:@< ;===@>A?BABDAF@G=H9H6G5F4D4C5B6C5D ==?>@?AAAD@F?G=H|=B4<H C3=H C34BDB|=;36= ;3E3 ;4@4E3 6=7<:;=;@<A=B?BBAE?G<H9H6G5F4D4C5B6C5D =;?<@=A?AB@E>G<H|=C6B7C8D7D6C4A3>3;496796<5@5D6F7G9H<H?GAEBCB@A>@=><;<9=7?6A >3<4:6897<6@6E7G <H>G@EACA?@=|=8369 E3D6B9=?;B:D9H B9<?:B9D8H 76:3<3A6 85:4<4A6C6D5E3|==3:495878:9<;=>=B<C;D9D6C4@3=3 =3;4:5979::<;= >=A<B;C9C6B4@3 ;=7>5@4B4E5G8H<H@GAFBDBAA?@>>= ;=8>6@5B5E6G8H <H?G@FADA@@>|=C:B<@>>?;?9>8=7;7886:4=3@3B4C5D7D;C?BB@E>G;H8H6G5E5D6C7D6E 9>8<8896;4=3 B4C6C;B?AB?E=G;H|88:7;8<9;8: 5F4G5H6G|88:7;8<9;8: 5H4G5F6G6H5J3L|>F66?FH|?6<H< 6BHB|>66F?6H|=97:899888795:4=3A3D4E6E8D:C;==;>;@<A>A A3C4D6D8C:B;@< :F9G:H;G:F|@D;C9A8>8<9;::=:@;B=C@CBBC@ >8<:;=;@<B=C D8C@CBECGCIAJ>J<I9H7F5D4A3>3;49577695<5?6B7D9F;G>HAHDGFFGE E8D@DBEC|;2H4G7D:@>9A3AH@E>B<@9>7>6?6A7C9E<G?HDH|=?5@6@9?=>@=B;E9G7H6H5G5D6?7<8::7<5>4A3D3F4G6G8F:E;C<@= ?=@=C>D?EAEDDFCGAH>H<G;E|<>9>:?;A;C:D8D6C4A3>3;496796;5?5C6F7G9H;H>G@EAC|>?3=4<6;::@9C8E6G4H2H1G1E2D4D6E8G;H>HAGCEEAF<F8E5D4B3?3=5=7>:@=B?EAGB|<@7@8A9C9D8D6C4@3<39486899;:<==:=7>6?5A5D6F7G:H=H@GBECC|<<9:9887684;3>3B4E4G3 B4@;>A<E:G8H6H4G3E3C4B6B8C ;=D=|>2H4G8C;><;=7=4<3;3:49699:;<<@<C;D:E8E>DCCEAG>H:H7G5E4C4A|>9:7967667493:3<4=6=8<<:B8F6H4H3G3E 9?B<D;G9I7J5J4I3H3F5D9B?ADAGBHCHEGFFHC|:@C>A<>;<:9:6;4<3>3?4@6@9?>=C<E:G8H6H4G3E3C4B6B8C|9<K:H8C7=7784:3<3=4>7>:=?:H8N7Q6S4T3S3Q4N6K8I;G?E|>9:7967667493:3<4=6=8<<:B8F6H4H3G3E J6J4I3H3F4D6B9@;><<< ><?>?E@GAHBHDGEFGC|<6?8?<>?<A:B8B5A3?3>4=6<;;@:C9E7G5H3H2G2E3D5D7E:G=H?HBGDE|A7:594746547383:4;6;8:=9A7H 9A<9>5?4A3B3D4E6E8D=CAAH CAF9H5I4K3L3N4O6O8N=LDLGMHNHPGQFSC|=7:594746547383:4;6;8:=9A7H 9A<9>5?4A3C3E4F6F8E=CDCGDHEHGGHFJC|=>3;496796;5?5C6F7G9H;H>G@EBBC@D<D8C5B4@3>3<5<8=;?>A@DBFC|??5@6@9?=>@=B;E9G7H6H5G5D6?7<8::7<5>4A3F3H4I5J7J:I<H=F>C>A=@<|>?9>;=<;=9=8;8996;4>3A3C4D6D:C=A@=D:F8G5H3H2G2E3D5D7E:G=H@HCGEE|??5@6@9?=>@=B;E9G7H6H5G5D6?7<8::7<5>4A3E3G4H5I7I:H<G=E>B>?=@>A@AEBGDHFGGFIC|<2H4G6E9A;>=:>7>4=3<3;4:6:8;:=<@>B@CBCDBFAG>H:H7G5E4C4A|;<9:9887684;3>3B4E4G3 B4@;>A<E:G8H6H4G3E3C4B6B8C|=7:594746547383:4;6;8:<9?8C8E9G;H=H?G@FBBE:G3 E:D>CDCGDHEHGGHFJC|=7:594746547383:4;6;8:<9?8C8F9H;H=G@DBAD=E:F6F4E3D3C4B6B8C;E=G>|?7:594746547383:4;6;9:H D3:H D3BH P3N4K7H;EABH|>:989787684:3<3>4?6?9=B=E>G@HBHDGEEECDBBB I6I4H3F3D4B6@9<B:E8G6H4H3G3E|=7:594746547383:4;6;8:<9?8C8E9G:H<H>G@EBBC@E: G3E:BD@J>O<S:T9S9Q:N<K?HBFGC|=?9>;=<;=9=8;8996;4>3A3C4D6D:C=AA>D:G8H5H4G4E5D8D:E;F<H<K;N:P8S6T5S5Q6N8K;H>FDC|96/6O 7/7O 6/=/ 6O=O|923@K|9;/;O </<O 5/</ 5O<O|:89:6<9 5<:7?< :7:H|:2JBJ|8;395878899:897|<;B:@8?6?4@3A2C2E3G5H7H9G:E<?;D;G<H=H?G@FBC|;2C4@7;8996948364564:3A3G4H5H7G9E:B:?;C<D>D@C|89A9@8?6?4@3A2C2E3G5H8H;F=C|<;B:@8?6?4@3A2C2E3G5H7H9G:E@3 <?;D;G<H=H?G@FBC|83F5E6D7B7@6?5?3@2B2E3G5H7H9G:F<C|72C6>8;99:6:49374664>1G.N-Q-S.T0S1P2G3H5H7G8F:C|;;B:@8?6?4@3A2C2E3G5H7H9G:F <?:F6Q5S3T2S2Q3N6K9I;H>FAC|<2C4@7;8996948364564:3@2H 2H3E4C6@8?:?;@;B:E:G;H<H>G?FAC|75:5;6;6:5: 2C4?2E2G3H4H6G7F9C|75:5;6;6:5: 2C4?.Q-S+T*S*Q+N.K1I3H6F9C|;2C4@7;8996948364564:3@2H 2H3E4C6@8?:?;@;B9C6C 6C8D9G:H;H=G>F@C|72C4@7;8996948364564:3A3G4H5H7G8F:C|>2C4@6?7@7A6E5H 6E7C9@;?=?>@>A=E<H =E>C@@B?D?E@EBDEDGEHFHHGIFKC|<2C4@6?7@7A6E5H 6E7C9@;?=?>@>B=E=G>H?HAGBFDC|:8?6?4@3A2C2E3G5H7H9G:F;D;B:@8?7@7B8D:E=E?D@C|:2C4@5>4B.T 4B5@7?9?;@<B<D;F:G8H 4G6H9H<G>FAC|;;B:@8?6?4@3A2C2E3G5H7H9G <?;B9G6N5Q5S6T8S9P9I;H>FAC|:2C4@5>5@8@9A9C8F8G9H:H<G=F?C|92C4@5>5@7C8E8G6H 2G4H8H:G;F=C|82C4@6< 933E3G4H6H8G9F;C 3;:;|;2C4?2E2G3H5H7G9E;B <?:E:G;H<H>G?FAC|;2C4?3D3G4H5H8G:E;B;? ;?<C=D?DAC|>5?3A2D2F3H5H7G9E ;?9E9G:H<H>G@EABA? A?BCCDEDGC|:2C4@6?8?9@9G:H=H@FBC ?@>?<?;@7G6H4H3G|;2C4?2E2G3H5H7G9E;B <?6Q5S3T2S2Q3N6K9I;H>FAC|:2C4@6?8?:A:C9E7G4H6I7K7N6Q5S3T2S2Q3N6K9I=F@C|9;/908173758798:::<8> 90828496:7;9;;:=6?:A;C;E:G9H8J8L9N 8@:B:D9F8G7I7K8M9N;O|66/6O|97/90:1;3;5:7988:8<:> 90:2:49687797;8=<?8A7C7E8G9H:J:L9N :@8B8D9F:G;I;K:M9N7O|>5B5@6=8<:<<=@@BADAF@G> 5@6>8=:=<>@ABBDBFAG>G<",SANS="7737A 7F6G7H8G7F|:636: >3>:|==/6O C/<O 6<D< 5BCB|<:/:L >/>L C6A4>3:37456586:7;9<?>A?B@CBCEAG>H:H7G5E|>G35H :3<5<7;99:7:58566483:3<4?5B5E4G3 CAAB@D@FBHDHFGGEGCEACA|?I<I;H:G:F;E=CBAE?G=H9H7G6F5D5B6@7?>;?:@8@6?4=3;4:6:8;;=>BEDGFHHHIGIF|775647384867869|9=/;194786=6A7F9J;M=O|95/7194;8<=<A;F9J7M5O|::9:E 5<?B ?<5B|??6?H 6?H?|67D6E5D6C7D7F5H|?6?H?|66C5D6E7D6C|=F/4O|<;384675<5?6D8G;H=H@GBDC?C<B7@4=3;3|<87:6=3=H|<68677584:3>3@4A5B7B9A;?>5HCH|<73B3<;?;A<B=C@CBBE@G=H:H7G6F5D|<?35ADA ?3?H|<A3736<7;::=:@;B=C@CBBE@G=H:H7G6F5D|<B6A4>3<394776<6A7E9G<H=H@GBECBCAB>@<=;<;9<7>6A|<C39H 53C3|<:37466687:9;=<@=B?CACDBFAG>H:H7G6F5D5A6?8=;<?;A:B8B6A4>3:3|<B:A=??<@;@8?6=5:596684;3<3?4A6B:B?AD?G<H:H7G6E|66<5=6>7=6< 6C5D6E7D6C|66<5=6>7=6< 7D6E5D6C7D7F5H|>F66?FH|?6<H< 6BHB|>66F?6H|;5857657493=3?4@5A7A9@;?<;>;A ;F:G;H<G;F|@D;C9A8>8<9;::=:@;B=C@CBBC@ >8<:;=;@<B=C D8C@CBECGCIAJ>J<I9H7F5D4A3>3;49577695<5?6B7D9F;G>HAHDGFFGE E8D@DBEC|;;33H ;3CH 6A@A|<636H 63?3B4C5D7D9C;B<?= 6=?=B>C?DADDCFBG?H6H|=D8C6A4?3;39476685;5@6C7E9G;H?HAGCEDC|<636H 63=3@4B6C8D;D@CCBE@G=H6H|;636H 63C3 6=>= 6HCH|:636H 63C3 6=>=|=D8C6A4?3;39476685;5@6C7E9G;H?HAGCEDCD@ ?@D@|=636H D3DH 6=D=|6636H|:>3>C=F<G:H8H6G5F4C4A|<636H D36A ;<DH|9636H 6HBH|>636H 63>H F3>H F3FH|=636H 63DH D3DH|=;39476685;5@6C7E9G;H?HAGCEDCE@E;D8C6A4?3;3|<636H 63?3B4C5D7D:C<B=?>6>|=;39476685;5@6C7E9G;H?HAGCEDCE@E;D8C6A4?3;3 >DDJ|<636H 63?3B4C5D7D9C;B<?=6= ==DH|<C6A4>3:37456586:7;9<?>A?B@CBCEAG>H:H7G5E|::3:H 33A3|=636B7E9G<H>HAGCEDBD3|;33;H C3;H|>439H >39H >3CH H3CH|<53CH C35H|;33;=;H C3;=|<C35H 53C3 5HCH|96/6O 7/7O 6/=/ 6O=O|923@K|9;/;O </<O 5/</ 5O<O|::12? :1B?|;2ODO|6785:5<6=7<6;5<|<A:AH A=?;=:::8;6=5@5B6E8G:H=H?GAE|;636H 6=8;::=:?;A=B@BBAE?G=H:H8G6E|;A=?;=:::8;6=5@5B6E8G:H=H?GAE|<A3AH A=?;=:::8;6=5@5B6E8G:H=H?GAE|;5@A@A>@<?;=:::8;6=5@5B6E8G:H=H?GAE|9<3:384777H 4:;:|<A:AJ@M?N=O:O8N A=?;=:::8;6=5@5B6E8G:H=H?GAE|<636H 6>9;;:>:@;A>AH|65364736253 6:6H|77384938273 8:8K7N5O3O|:636H @:6D :@AH|6636H|A6:6H 6>9;;:>:@;A>AH A>D;F:I:K;L>LH|<6:6H 6>9;;:>:@;A>AH|<::8;6=5@5B6E8G:H=H?GAEBBB@A=?;=:::|;6:6O 6=8;::=:?;A=B@BBAE?G=H:H8G6E|<A:AO A=?;=:::8;6=5@5B6E8G:H=H?GAE|86:6H 6@7=9;;:>:|;@=?;<:9:6;5=6?8@=A?B@D@E?G<H9H6G5E|9737D8G:H<H 4:;:|<6:6D7G9H<H>GAD A:AH|:4::H @::H|=5:9H =:9H =:AH E:AH|;5:@H @:5H|:4::H @::H8L6N4O3O|;@:5H 5:@: 5H@H|9;/908173758798:::<8> 90828496:7;9;;:=6?:A;C;E:G9H8J8L9N 8@:B:D9F8G7I7K8M9N;O|66/6O|97/90:1;3;5:7988:8<:> 90:2:49687797;8=<?8A7C7E8G9H:J:L9N :@8B8D9F:G;I;K:M9N7O|>5B5@6=8<:<<=@@BADAF@G> 5@6>8=:=<>@ABBDBFAG>G<";
function dec(d){return d.split("|").map(function(g){return{half:g.charCodeAt(0)-50,strokes:g.slice(1).split(" ").filter(function(s){return s.length>1}).map(function(s){var p=[];for(var i=0;i+1<s.length;i+=2)p.push(s.charCodeAt(i)-50,s.charCodeAt(i+1)-50);return p})}})}
var FS=dec(SCRIPT),FN=dec(SANS);
function zuf(seed){var a=(seed>>>0)||1;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function k(v){return v<0?0:v>1?1:v}
function sm(a,b,v){var t=k((v-a)/(b-a));return t*t*(3-2*t)}
function el(n,a){var e=document.createElementNS(NS,n);for(var x in a)e.setAttribute(x,a[x]);return e}
function pfad(p){var d="";for(var i=0;i<p.length;i+=2)d+=(i?"L":"M")+p[i].toFixed(2)+" "+p[i+1].toFixed(2);return p.length===2?d+"l0.01 0":d}
function feder(p,nx,ny){var d="";for(var i=2;i<p.length;i+=2){var ax=p[i-2],ay=p[i-1],bx=p[i],by=p[i+1],s=((bx-ax)*ny-(by-ay)*nx)>=0?1:-1;
 d+="M"+(ax+nx*s).toFixed(2)+" "+(ay+ny*s).toFixed(2)+"L"+(bx+nx*s).toFixed(2)+" "+(by+ny*s).toFixed(2)+"L"+(bx-nx*s).toFixed(2)+" "+(by-ny*s).toFixed(2)+"L"+(ax-nx*s).toFixed(2)+" "+(ay-ny*s).toFixed(2)+"Z"}return d}
function laenge(p){var l=0;for(var i=2;i<p.length;i+=2)l+=Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1]);return l}
/* Handschrift-Zeile wie atpLayout: jeder Buchstabe leicht gekippt, skaliert, zittrig */
function schreib(text,seed){var r=zuf(seed),out=[],pen=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 for(var c=0;c<text.length;c++){var ch=text[c],g=ch===" "?null:FS[ch.charCodeAt(0)-33];if(!g||!g.strokes.length){pen+=9;continue}
  var gx0=1e9,gx1=-1e9;g.strokes.forEach(function(s){for(var i=0;i<s.length;i+=2){gx0=Math.min(gx0,s[i]);gx1=Math.max(gx1,s[i])}});
  var cx=(gx0+gx1)/2,rot=(r()-.5)*.07,sc=1+(r()-.5)*.07,dy=(r()-.5)*.66,co=Math.cos(rot),si=Math.sin(rot);
  g.strokes.forEach(function(s){var o=[];for(var i=0;i<s.length;i+=2){var lx=(s[i]-cx)*sc,ly=(s[i+1]-14)*sc,x=(pen+(cx-gx0)+lx*co-ly*si)*.86+(r()-.5)*.3,y=14+lx*si+ly*co+dy+(r()-.5)*.3;
   o.push(x,y);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}out.push(o)});
  pen+=gx1-gx0+.3+(ch>="A"&&ch<="Z"?2:0)}
 return{st:out,x0:x0,x1:x1,y0:y0,y1:y1}}
var svg,gZoom,loch,buch=[],punkt,clips=[],ink=[],inkP,rough,roughEls=[],kick,kickEls=[],F=null,cap=0,fs=0,altW=0,altH=0,bereit=false,L=[];
function bau(){var wirt=document.querySelector(".ergun-schluss");if(!wirt)return false;
 svg=el("svg",{"class":"ep-papier","aria-hidden":"true"});
 var defs=el("defs",{});
 var boil=el("filter",{id:"ep-boil",x:"-10%",y:"-30%",width:"120%",height:"160%"});var tb=el("feTurbulence",{type:"fractalNoise",baseFrequency:".02",numOctaves:"2",seed:"3",result:"n"});
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var an=el("animate",{attributeName:"seed",values:"3;6;9",dur:".375s",calcMode:"discrete",repeatCount:"indefinite"});tb.appendChild(an)}
 boil.appendChild(tb);boil.appendChild(el("feDisplacementMap",{"in":"SourceGraphic",in2:"n",scale:"3",xChannelSelector:"R",yChannelSelector:"G",id:"ep-boil-d"}));defs.appendChild(boil);
 var m=el("mask",{id:"ep-m",maskUnits:"userSpaceOnUse",x:-1e5,y:-1e5,width:2e5,height:2e5});
 m.appendChild(el("rect",{x:-1e5,y:-1e5,width:2e5,height:2e5,fill:"#fff"}));
 gZoom=el("g",{});
 for(var i=0;i<=WORT.length;i++){var cp=el("clipPath",{id:"ep-c"+i,clipPathUnits:"userSpaceOnUse"}),rc=el("rect",{x:-1e5,y:0,width:2e5,height:0});cp.appendChild(rc);defs.appendChild(cp);clips.push(rc);
  var g=el("g",{"clip-path":"url(#ep-c"+i+")"}),t;if(i<WORT.length){t=el("text",{fill:"#000"});t.textContent=WORT[i];buch.push(t)}else{t=el("circle",{fill:"#000"});punkt=t}g.appendChild(t);gZoom.appendChild(g)}
 m.appendChild(gZoom);loch=el("circle",{fill:"#000",r:0});m.appendChild(loch);
 defs.appendChild(m);svg.appendChild(defs);
 svg.appendChild(el("rect",{x:0,y:0,width:"100%",height:"100%",fill:"#fff",mask:"url(#ep-m)"}));
 rough=el("g",{filter:"url(#ep-boil)",fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});svg.appendChild(rough);
 var gi=el("g",{filter:"url(#ep-boil)",fill:"none",stroke:TINTE,"stroke-linejoin":"round"});
 for(var j=0;j<WORT.length;j++){var ti=el("text",{});ti.textContent=WORT[j];gi.appendChild(ti);ink.push(ti)}
 inkP=el("circle",{});gi.appendChild(inkP);svg.appendChild(gi);
 kick=el("g",{filter:"url(#ep-boil)",fill:TINTE});svg.appendChild(kick);
 wirt.insertBefore(svg,wirt.firstChild);return true}
function messen(W,H){var family='HjSans,"Inter Tight",Inter,"Helvetica Neue",Arial,sans-serif',weight="800";
 var c=document.createElement("canvas").getContext("2d");c.font=weight+" 100px "+family;
 var m=c.measureText(WORT+"."),bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,asc=m.actualBoundingBoxAscent;
 var ls=-4,breit=bw+ls*WORT.length,sc=Math.min(W*.8/breit,H*.24/asc),x0=W/2-breit*sc/2,base=H*.5+asc*sc/2;
 fs=100*sc;cap=asc*sc;L=[];
 for(var i=0;i<WORT.length;i++){var vor=c.measureText(WORT.slice(0,i)).width+ls*i,bx=c.measureText(WORT[i]).width;
  [buch[i],ink[i]].forEach(function(t){t.setAttribute("x",x0+vor*sc);t.setAttribute("y",base);t.setAttribute("font-family",family);t.setAttribute("font-weight",weight);t.setAttribute("font-size",fs)});
  ink[i].setAttribute("stroke-width",Math.max(1.5,fs*.014).toFixed(2));
  L.push({x:x0+vor*sc,w:bx*sc,cx:x0+(vor+bx/2)*sc})}
 var pv=c.measureText(WORT).width+ls*WORT.length,pm=c.measureText(".");
 var pr=(pm.actualBoundingBoxAscent+pm.actualBoundingBoxDescent)/2*sc*1.02,pcx=x0+(pv+(pm.actualBoundingBoxRight-pm.actualBoundingBoxLeft)/2)*sc,pcy=base-(pm.actualBoundingBoxAscent-pm.actualBoundingBoxDescent)/2*sc;
 punkt.setAttribute("cx",pcx);punkt.setAttribute("cy",pcy);punkt.setAttribute("r",pr);inkP.setAttribute("cx",pcx);inkP.setAttribute("cy",pcy);inkP.setAttribute("r",pr);inkP.setAttribute("stroke-width",Math.max(1.5,fs*.014).toFixed(2));
 L.push({x:pcx-pr,w:pr*2,cx:pcx,dot:1});
 F={x:pcx,y:pcy,r:pr,base:base};
 document.getElementById("ep-boil-d").setAttribute("scale",Math.max(2,fs*.018).toFixed(1));
 /* Skizze: zwei Hilfslinien, dann je Buchstabe zwei lockere Durchgänge des Sans-Skeletts (wie die Vorlage) */
 while(rough.firstChild)rough.removeChild(rough.firstChild);roughEls=[];
 var r=zuf(20),liste=[],links=L[0].x-fs*.12,rechts=pcx+pr+fs*.16,s=cap/21;
 function hilfe(y,kk){var p=[];for(var i=0;i<=8;i++){var t=i/8;p.push(links+(rechts-links)*t+(r()-.5)*2,y+(r()-.5)*fs*.012+kk*t*fs*.02)}liste.push({p:p,w:Math.max(1,fs*.005),hilfe:1})}
 hilfe(base,.4);hilfe(base-cap,-.3);
 (WORT+".").split("").forEach(function(ch,i){var g=FN[ch.charCodeAt(0)-33];if(!g)return;var gx0=1e9,gx1=-1e9;g.strokes.forEach(function(st){for(var q=0;q<st.length;q+=2){gx0=Math.min(gx0,st[q]);gx1=Math.max(gx1,st[q])}});
  var gcx=(gx0+gx1)/2,cx=L[i].cx;
  for(var pass=0;pass<2;pass++){var sx=s*(pass?1.04:.98)*(1.12+(r()-.5)*.08),sy=s*(pass?1.03:1),rot=(r()-.5)*.08,ox=(r()-.5)*fs*.03+(pass?fs*.012:0),oy=(r()-.5)*fs*.02,co=Math.cos(rot),si=Math.sin(rot);
   g.strokes.forEach(function(st){var p=[];for(var q=0;q<st.length;q+=2){var lx=(st[q]-gcx)*sx,ly=(st[q+1]-22)*sy;p.push(cx+ox+lx*co-ly*si+(r()-.5)*fs*.008,base+oy+lx*si+ly*co+(r()-.5)*fs*.008)}liste.push({p:p,w:fs*(pass?.009:.018)})})}});
 var lens=liste.map(function(o){return Math.max(laenge(o.p),fs*.02)}),tot=lens.reduce(function(a,b){return a+b},0),acc=0;
 var gG=el("g",{stroke:GEIST,opacity:".7",transform:"translate("+(fs*.014).toFixed(1)+" "+(fs*.01).toFixed(1)+")"}),gB=el("g",{stroke:STIFT});rough.appendChild(gG);rough.appendChild(gB);
 liste.forEach(function(o,i){var a=acc/tot;acc+=lens[i];var b=acc/tot;[gG,gB].forEach(function(grp){var pe=el("path",{d:pfad(o.p),"stroke-width":o.w.toFixed(2),"stroke-opacity":o.hilfe?".5":"1",pathLength:"1","stroke-dasharray":"1 2","stroke-dashoffset":"1.001"});pe.__a=a;pe.__b=b;grp.appendChild(pe);roughEls.push(pe)})});
 /* Handschrift oben: „Websites von“ mit Breitfeder */
 while(kick.firstChild)kick.removeChild(kick.firstChild);kickEls=[];
 var lay=schreib(KICK,12),u=fs*.27/21,kw=(lay.x1-lay.x0)*u,kx=W/2-kw/2-lay.x0*u,ky=base-cap-fs*.16-lay.y1*u;
 var gK=el("g",{transform:"translate("+kx.toFixed(1)+" "+ky.toFixed(1)+") scale("+u.toFixed(4)+")"}),defsK=svg.querySelector("defs");
 var old=document.getElementById("ep-km");if(old)old.parentNode.removeChild(old);
 var km=el("mask",{id:"ep-km",maskUnits:"userSpaceOnUse",x:lay.x0-6,y:lay.y0-6,width:lay.x1-lay.x0+12,height:lay.y1-lay.y0+12}),kmg=el("g",{fill:"none",stroke:"#fff","stroke-width":"4.4","stroke-linecap":"round","stroke-linejoin":"round"});
 var kl=lay.st.map(laenge),kt=kl.reduce(function(a,b){return a+b},0)||1,ka=0;
 lay.st.forEach(function(p,i){var pe=el("path",{d:pfad(p),pathLength:"1","stroke-dasharray":"1 2","stroke-dashoffset":"1.001"});pe.__a=(ka/kt+.03*i)/(1+.03*lay.st.length);ka+=kl[i];pe.__b=(ka/kt+.03*i)/(1+.03*lay.st.length);kmg.appendChild(pe);kickEls.push(pe)});
 km.appendChild(kmg);defsK.appendChild(km);
 var nx=Math.cos(-38*Math.PI/180)*1.3,ny=Math.sin(-38*Math.PI/180)*1.3,gm=el("g",{mask:"url(#ep-km)"});
 gm.appendChild(el("path",{d:lay.st.map(function(p){return feder(p,nx,ny)}).join("")}));
 gm.appendChild(el("path",{d:lay.st.map(pfad).join(""),fill:"none",stroke:TINTE,"stroke-width":"0.7","stroke-linecap":"round"}));
 gK.appendChild(gm);kick.appendChild(gK)}
/* Plopp wie atp-pop: Schlüsselbilder [t, dy(em), sx, sy, deckkraft] */
var POP=[[0,-.18,.55,1.45,0],[.38,.02,1.22,.78,1],[.62,-.03,.93,1.08,1],[.82,0,1.03,.97,1],[1,0,1,1,1]];
function pop(t){if(t<=0)return POP[0];if(t>=1)return POP[4];for(var i=1;i<POP.length;i++)if(t<=POP[i][0]){var a=POP[i-1],b=POP[i],u=(t-a[0])/(b[0]-a[0]);u=u*u*(3-2*u);return[t,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,a[3]+(b[3]-a[3])*u,a[4]+(b[4]-a[4])*u]}return POP[4]}
function dash(e,v){var o=v>=1?"0":v<=0?"1.001":(1-v).toFixed(4);if(e.__o!==o){e.__o=o;e.setAttribute("stroke-dashoffset",o)}}
function lauf(){requestAnimationFrame(lauf);if(!svg&&!bau())return;
 if(!bereit){if(document.fonts&&document.fonts.status!=="loaded"&&!lauf.warte){lauf.warte=1;document.fonts.ready.then(function(){bereit=true;altW=0})}else bereit=true}
 var mg=document.querySelector(".mg");if(!mg)return;
 var vh=innerHeight,W=innerWidth,H=vh,r=mg.getBoundingClientRect(),y=-r.top;
 if(W!==altW||H!==altH){altW=W;altH=H;messen(W,H)}
 /* B: Aufbau (Skizze → Tusche → All), danach P: Zoom durch den Punkt */
 var B=k((y-vh*.02)/(vh*.72)),P=k((y-vh*.85)/(vh*1.5));
 var sicht=y>-vh*.02&&P<1;svg.style.display=sicht?"block":"none";
 if(!sicht){if(P>=1)window.__sternPunkt=null;return}
 /* 1 Skizze */
 var kr=k(B/.42);for(var i=0;i<roughEls.length;i++){var e=roughEls[i];dash(e,k((kr-e.__a)/Math.max(1e-6,e.__b-e.__a)))}
 rough.style.opacity=(1-sm(.86,.99,B)).toFixed(3);
 /* Handschrift */
 var kk=k((B-.03)/.4);for(var j=0;j<kickEls.length;j++){var q=kickEls[j];dash(q,k((kk-q.__a)/Math.max(1e-6,q.__b-q.__a)))}
 kick.style.opacity=(1-sm(0,.06,P)).toFixed(3);
 /* 2 Tusche mit Plopp, 3 All füllt von unten */
 var n=L.length;
 for(var b2=0;b2<n;b2++){var f=n<=1?0:b2/(n-1),ti=k((B-(.3+f*.3))/.16),tp=k((B-(.46+f*.34))/.16),pp=pop(ti),o=L[b2];
  var ox=o.cx,oy=F.base-cap*.15,tr="translate("+ox.toFixed(1)+" "+(oy+pp[1]*fs).toFixed(1)+") scale("+pp[2].toFixed(3)+" "+pp[3].toFixed(3)+") translate("+(-ox).toFixed(1)+" "+(-oy).toFixed(1)+")";
  var inkEl=b2<WORT.length?ink[b2]:inkP,maskEl=b2<WORT.length?buch[b2]:punkt;
  inkEl.setAttribute("transform",tr);maskEl.setAttribute("transform",tr);
  var pe=1-sm(.5,1,tp);inkEl.setAttribute("stroke-opacity",(pp[4]*pe).toFixed(3));
  var hoch=fs*1.3,ez=tp<.5?4*tp*tp*tp:1-Math.pow(-2*tp+2,3)/2,yy=F.base+fs*.12-hoch*ez;
  clips[b2].setAttribute("y",yy.toFixed(1));clips[b2].setAttribute("height",(hoch*ez+1).toFixed(1))}
 /* Zoom durch den Punkt wie bisher (Vorlage Glyph Portal) */
 var E=k(P/.85),Y=E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2,Zm=Math.hypot(W,H)/(2*F.r)*1.04,Z=Math.exp(Math.log(Zm)*Y),
  J=Zm===1?0:(1/Z-1)/(1/Zm-1),px=F.x+(W/2-F.x)*J,py=F.y+(H*.5-F.y)*J,rot=-4*sm(.06,.5,E)*(1-sm(.62,.92,E));
 var rr=F.r*Z;
 if(rr>180){gZoom.style.display="none";loch.setAttribute("cx",px);loch.setAttribute("cy",py);loch.setAttribute("r",rr)}
 else{gZoom.style.display="";loch.setAttribute("r",0);gZoom.setAttribute("transform","translate("+px+" "+py+") rotate("+rot+") scale("+Z+") translate("+(-F.x)+" "+(-F.y)+")")}
 window.__sternPunkt={x:px,y:py}}
requestAnimationFrame(lauf)})();
