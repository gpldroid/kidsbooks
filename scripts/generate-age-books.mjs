// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const OUT=path.join(ROOT,"public/images/illustrations");
const TMP=path.join(ROOT,".tmp/kidsbooks-accessibility");
const books=[
{slug:"mis-primeros-vehiculos",title:"Mis primeros vehículos",language:"es",age:"3-4 años",stroke:10,welcomeTitle:"¡Hola! Mira y colorea.",welcome:"Descubre vehículos que viajan por la ciudad, el campo, el cielo y el agua. Mira sus formas grandes y elige tus colores favoritos.",back:"¡Hasta pronto! Sigue descubriendo el mundo.",coverImage:"/images/covers/mis-primeros-vehiculos.svg",scenes:[["Autobús escolar","Un autobús escolar grande de perfil, con ventanas amplias y ruedas redondas."],["Tractor del campo","Un tractor robusto con cabina sencilla y dos ruedas grandes."],["Bicicleta con cesta","Una bicicleta de perfil con dos ruedas grandes, manillar y cesta."],["Tren de pasajeros","Una locomotora con chimenea y dos vagones cortos."],["Avión de pasajeros","Un avión de perfil con alas amplias y pocas ventanas."],["Barco del puerto","Un barco de casco ancho, cabina sencilla y olas grandes."],["Camión de bomberos","Un camión de bomberos con escalera corta y ruedas grandes."],["Excavadora de juguete","Una excavadora con cabina, brazo articulado y pala ancha."],["Globo aerostático","Un globo grande con cesta y tres nubes separadas."],["Furgoneta de reparto","Una furgoneta de perfil con caja amplia y dos ruedas."],["Helicóptero de rescate","Un helicóptero lateral con rotor grande, cola y patines."],["Patinete infantil","Un patinete de perfil con plataforma ancha, dos ruedas y manillar alto."]]},
{slug:"aventura-entre-planetas",title:"Aventura entre planetas",language:"es",age:"6-8 años",stroke:6.2,welcomeTitle:"¡Prepárate para explorar!",welcome:"Viaja entre planetas, observa máquinas espaciales y descubre cómo exploran el universo las personas. Colorea cada escena a tu manera.",back:"¡La exploración continúa cada vez que haces una pregunta!",coverImage:"/images/covers/aventura-entre-planetas.svg",scenes:[["La Luna y sus cráteres","La Luna en primer plano con cráteres amplios y estrellas dispersas."],["Planeta de anillos","Un planeta con anillos inclinados y dos lunas pequeñas."],["Astronauta explorador","Un astronauta caminando con traje, visor y mochila claramente definidos."],["Rover en Marte","Un vehículo explorador de seis ruedas sobre terreno rocoso."],["Cometa brillante","Un cometa de núcleo grande y cola curva entre estrellas."],["Cohete en lanzamiento","Un cohete vertical con aletas y nubes de humo redondeadas."],["Satélite de comunicaciones","Un satélite con paneles solares geométricos y antena."],["Constelación imaginaria","Estrellas conectadas en una figura de animal imaginario."],["Observatorio nocturno","Un telescopio grande bajo una cúpula abierta."],["Estación espacial","Una estación con módulos conectados y paneles solares."],["La Tierra desde el espacio","La Tierra con continentes simplificados y una pequeña Luna."],["Paseo espacial","Dos astronautas trabajando junto a un módulo espacial."]]},
{slug:"pequenas-ideas-planeta-verde",title:"Pequeñas ideas para un planeta verde",language:"es",age:"8-10 años",stroke:4.8,welcomeTitle:"Ideas pequeñas, cambios importantes",welcome:"Observa soluciones para cuidar el agua, la energía y los espacios compartidos. Colorea los detalles y piensa qué ideas podrían funcionar en tu comunidad.",back:"Pequeñas acciones pueden construir un futuro mejor.",coverImage:"/images/covers/pequenas-ideas-planeta-verde.svg",scenes:[["Casa con energía solar","Una vivienda con paneles solares, ventanas eficientes y jardín."],["Parque de aerogeneradores","Tres turbinas de viento de distintos planos sobre colinas."],["Captación de lluvia","Un tejado conectado a canalones, depósito y jardín regado."],["Estación de reciclaje","Contenedores diferenciados y objetos reutilizables sin marcas."],["Huerto urbano vertical","Un edificio con terrazas de cultivo, jardineras y riego."],["Compostaje comunitario","Una compostera abierta con capas de hojas, restos vegetales y tierra."],["Movilidad compartida","Una calle con autobús, bicicletas, peatones y carril seguro."],["Puente para fauna","Un paso verde sobre una carretera con árboles y pequeños animales."],["Limpieza del río","Personas recogiendo residuos de la orilla con herramientas seguras."],["Aula de ciencia ambiental","Niños observando muestras de agua y plantas con instrumentos sencillos."],["Edificio de bajo consumo","Un edificio con ventilación cruzada, sombra vegetal y luz natural."],["Barrio verde del futuro","Un barrio con parque, transporte limpio y zonas peatonales."]]}
];
const C=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const E=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>';
const R=(x,y,w,h,rx=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'"/>';
const P=s=>'<polygon points="'+s+'"/>';
const L=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'"/>';
const Q=s=>'<path d="'+s+'"/>';
function vehicle(i){
 const a=[
 R(100,360,400,230,28)+R(145,405,85,95,8)+R(250,405,85,95,8)+R(355,405,85,95,8)+C(205,590,48)+C(410,590,48),
 R(190,405,255,140,20)+R(295,280,125,125,18)+R(320,300,75,80,8)+C(220,585,92)+C(450,565,55),
 C(165,570,92)+C(430,570,92)+L(165,570,290,410)+L(290,410,430,570)+L(165,570,430,570)+L(290,410,430,570)+L(290,410,340,330),
 R(85,400,250,180,25)+R(335,440,160,140,20)+R(150,310,70,90,8)+C(155,590,38)+C(280,590,38)+C(390,590,36)+C(465,590,36),
 E(295,460,210,48)+P("210,450 295,260 370,450")+P("210,475 295,680 370,475")+C(415,440,8)+C(380,440,8)+C(345,440,8),
 P("80,500 520,500 430,650 175,650")+R(230,330,160,175,18)+R(270,260,85,70,8)+Q("M95 710 Q180 680 260 710 T520 710"),
 R(90,400,405,190,22)+R(165,325,125,75,12)+L(285,325,450,225)+L(450,225,475,245)+C(195,590,48)+C(420,590,48),
 R(170,450,245,115,22)+R(245,340,135,110,15)+C(210,590,52)+C(395,590,52)+L(350,350,445,245)+L(445,245,510,360)+P("470,365 550,365 530,430 460,410"),
 E(295,355,150,185)+L(220,500,260,650)+L(370,500,330,650)+L(260,650,330,650)+R(260,650,70,65,8)+C(100,170,16)+C(490,190,16),
 R(100,405,400,180,28)+P("365,405 435,315 500,405")+R(140,435,105,85,8)+R(270,435,85,85,8)+C(205,590,48)+C(430,590,48),
 E(280,455,145,75)+C(410,450,50)+L(285,380,285,260)+L(110,260,470,260)+L(440,455,520,410)+L(520,410,520,500)+L(220,535,195,600)+L(345,535,375,600),
 C(205,590,35)+C(420,590,35)+L(205,590,250,490)+L(250,490,420,490)+L(420,490,435,360)+L(400,360,470,360)
 ];return a[i];
}
function space(i){
 const stars=C(85,130,10)+C(500,160,8)+C(115,700,7)+C(480,690,9)+C(300,95,6);
 const astronaut=(x,y)=>C(x,y-110,72)+R(x-72,y-38,144,175,38)+E(x,y-110,46,32)+R(x-95,y+125,70,95,14)+R(x+25,y+125,70,95,14)+L(x-72,y,x-145,y+80)+L(x+72,y,x+145,y+80);
 return [
 C(295,440,165)+C(210,365,19)+C(260,485,23)+C(365,400,17)+stars,
 C(295,440,130)+'<ellipse cx="295" cy="440" rx="245" ry="58" transform="rotate(-20 295 440)"/>'+C(100,205,32)+C(490,680,25),
 astronaut(295,450)+L(220,580,180,650)+L(370,580,410,650),
 R(175,420,250,120,22)+C(195,570,38)+C(275,570,38)+C(355,570,38)+C(435,570,38)+L(300,420,360,295)+C(370,275,42)+Q("M120 660 L180 620 L230 660 L290 625 L360 665 L440 625 L510 660"),
 C(390,420,72)+Q("M335 380 Q200 220 70 160 Q180 340 310 460")+stars,
 Q("M295 210 Q420 350 365 620 L225 620 Q170 350 295 210 Z")+C(295,400,42)+P("225,560 135,690 240,645")+P("365,560 455,690 350,645")+Q("M250 620 Q220 720 295 785 Q370 720 340 620"),
 R(235,360,125,160,16)+R(45,390,160,105,6)+R(390,390,160,105,6)+L(295,360,295,250)+C(295,225,32)+L(295,225,295,175),
 [[135,330],[215,235],[305,330],[390,235],[475,380],[365,520],[220,510]].map((v,j,ar)=>C(v[0],v[1],13)+(j?L(ar[j-1][0],ar[j-1][1],v[0],v[1]):"")).join("")+stars,
 R(220,300,155,90,20)+L(375,390,435,610)+L(435,610,295,700)+L(435,610,505,700)+L(435,610,435,735)+C(245,345,38),
 R(210,380,170,120,24)+R(65,405,125,70,7)+R(405,405,125,70,7)+C(295,440,75)+L(295,380,295,270)+C(295,245,30),
 C(295,440,160)+P("245,330 290,300 320,350 285,390 260,430 215,410 190,365")+P("335,450 390,420 430,465 400,520 350,560 320,510")+C(490,220,26),
 astronaut(215,450)+astronaut(420,500)+R(260,260,100,70,14)+L(295,330,295,385)
 ][i];
}
function green(i){
 const tree=(x,y,s)=>Q("M"+x+" "+y+" l-35 "+(70*s)+" h22 l-35 "+(65*s)+" h96 l-35 "+(-65*s)+" h22 z")+R(x-8,y+135*s,16,70*s,3);
 const panel=(x,y)=>R(x,y,115,55,3)+[1,2,3].map(k=>L(x+k*28,y,x+k*28,y+55)).join("")+L(x,y+27,x+115,y+27);
 const person=(x,y)=>C(x,y-55,22)+L(x,y-32,x,y+45)+L(x,y-5,x-28,y+25)+L(x,y-5,x+28,y+25)+L(x,y+45,x-22,y+85)+L(x,y+45,x+22,y+85);
 return [
 Q("M100 430 L295 260 L490 430 V700 H100 Z")+R(220,520,150,180,8)+panel(130,420)+panel(320,420)+R(150,465,55,65,4)+R(390,465,55,65,4)+tree(100,590,.55)+tree(500,590,.55),
 [140,300,460].map(x=>L(x,420,x,700)+C(x,410,14)+L(x,410,x-80,320)+L(x,410,x+85,325)+L(x,410,x,250)).join("")+Q("M70 710 Q180 650 290 710 T530 710"),
 Q("M100 430 L295 270 L490 430")+R(445,490,85,190,12)+L(445,430,485,490)+L(485,490,485,570)+Q("M295 430 V520 H485")+Q("M295 520 Q230 600 200 700")+[180,220,260,300].map(x=>C(x,680-(x%2)*25,12)).join(""),
 [145,295,445].map(x=>R(x-55,460,110,210,8)+R(x-42,480,84,45,5)+R(x-42,550,84,45,5)+R(x-42,620,84,35,5)+L(x-15,460,x-15,670)+L(x+15,460,x+15,670)).join("")+C(295,340,45)+L(295,385,295,460),
 R(125,290,345,390,15)+[0,1,2].map(k=>R(160+k*105,360,75,80,5)+R(160+k*105,470,75,80,5)+R(160+k*105,580,75,65,5)).join("")+[160,265,370].map(x=>C(x,335,24)).join("")+tree(295,180,.5),
 R(155,380,285,270,15)+L(155,465,440,465)+L(155,550,440,550)+[0,1,2,3].map(k=>E(200+k*60,420,20,12)).join("")+[0,1,2].map(k=>E(220+k*80,505,22,13)).join("")+L(295,650,295,710),
 Q("M60 610 H535")+R(95,440,240,145,22)+R(145,390,125,60,12)+C(155,600,32)+C(265,600,32)+R(390,485,80,18,6)+C(410,550,18)+C(485,550,18)+L(410,550,485,550)+person(365,510),
 Q("M60 590 Q180 510 295 590 T535 590")+Q("M60 620 H535")+R(185,490,225,70,12)+tree(145,340,.8)+tree(460,340,.8)+C(250,465,15)+C(350,465,15)+L(250,480,250,530)+L(350,480,350,530),
 Q("M80 640 Q180 560 280 640 T520 640")+person(220,490)+person(380,490)+R(285,515,60,85,8)+L(315,600,315,650)+C(125,540,22)+C(490,540,22)+L(110,680,500,680),
 R(100,300,395,370,12)+[0,1,2].map(k=>R(145+k*115,365,75,95,5)+R(145+k*115,490,75,95,5)).join("")+person(295,590)+C(200,255,24)+C(390,255,24),
 R(155,260,285,420,12)+[0,1,2].map(k=>R(190+k*80,330,55,75,4)+R(190+k*80,435,55,75,4)).join("")+Q("M100 700 Q170 620 220 700")+tree(470,500,.7)+L(105,320,490,320)+L(105,320,105,270)+L(490,320,490,270),
 [90,250,410].map(x=>tree(x,460,.8)).join("")+R(220,480,190,120,15)+C(265,630,30)+C(370,630,30)+Q("M70 720 H530")+Q("M115 680 Q295 600 475 680")+R(290,355,95,70,8)+C(338,320,25)
 ][i];
}

function spaceExtra(i){
 const grid=(x,y,w,h,cols,rows)=>Array.from({length:cols-1},(_,k)=>L(x+(k+1)*w/cols,y,x+(k+1)*w/cols,y+h)).join("")+Array.from({length:rows-1},(_,k)=>L(x,y+(k+1)*h/rows,x+w,y+(k+1)*h/rows)).join("");
 const star=(x,y)=>P(x+","+(y-14)+" "+(x+4)+","+(y-4)+" "+(x+14)+","+y+" "+(x+4)+","+(y+4)+" "+x+","+(y+14)+" "+(x-4)+","+(y+4)+" "+(x-14)+","+y+" "+(x-4)+","+(y-4));
 return [
   [C(160,300,28),C(420,560,22),C(390,270,16),star(480,300),star(115,560)].join(""),
   [Q("M210 435 Q250 390 285 415"),Q("M310 465 Q350 490 385 455"),C(240,410,12),C(350,470,10),star(115,220)].join(""),
   [E(295,338,28,12),R(260,410,70,55,8),C(230,475,14),C(365,475,14),L(230,475,210,500),L(365,475,385,500),L(275,410,275,465),L(315,410,315,465),C(295,435,8)].join(""),
   [C(195,570,16),C(275,570,16),C(355,570,16),C(435,570,16),grid(180,420,230,40,3,2),L(360,295,360,235),C(360,225,10),Q("M115 675 l25 -18 l25 18 l25 -18 l25 18")].join(""),
   [star(170,230),star(465,610),C(210,510,15),C(255,540,9),C(300,570,12),Q("M105 680 Q200 650 270 680")].join(""),
   [R(270,430,60,80,14),C(300,460,15),L(250,620,210,670),L(350,620,390,670),Q("M245 640 Q295 690 355 640"),L(295,210,295,170),C(295,155,8)].join(""),
   [grid(45,390,155,105,4,3),grid(395,390,155,105,4,3),L(295,360,295,310),C(295,295,10),L(250,500,220,550),L(340,500,370,550)].join(""),
   [Q("M120 360 Q170 300 220 360 Q270 420 320 360 Q370 300 420 360"),star(110,220),star(490,220),C(295,600,12)].join(""),
   [Q("M180 380 Q190 250 295 220 Q400 250 410 380"),L(295,220,295,165),C(295,150,12),R(270,400,50,28,5),L(200,350,390,350),L(225,300,365,300)].join(""),
   [grid(45,405,125,90,3,3),grid(425,405,125,90,3,3),R(250,415,90,85,18),L(295,350,295,300),C(295,285,12),L(160,550,435,550),C(160,550,12),C(435,550,12)].join(""),
   [Q("M210 385 Q250 330 295 365 Q340 330 380 385"),C(210,510,18),C(385,510,18),L(160,620,430,620),star(465,240)].join(""),
   [E(215,335,32,18),E(380,335,32,18),R(270,420,60,50,8),C(295,445,10),L(250,620,215,670),L(350,620,385,670),L(295,380,295,410),star(120,250)].join("")
 ][i];
}
function greenExtra(i){
 const leaf=(x,y,s=1)=>E(x,y,16*s,8*s)+L(x-12*s,y+5*s,x+12*s,y-5*s);
 const window=(x,y)=>R(x,y,42,46,4)+L(x+21,y,x+21,y+46)+L(x,y+23,x+42,y+23);
 const cell=(x,y)=>R(x,y,36,22,2)+L(x+12,y,x+12,y+22)+L(x+24,y,x+24,y+22)+L(x,y+11,x+36,y+11);
 return [
   [cell(160,420),cell(205,420),cell(350,420),cell(395,420),R(455,545,30,85,8),L(470,545,470,515),leaf(120,680),leaf(485,680),Q("M120 725 H480")].join(""),
   [C(140,225,18),C(300,205,22),C(460,235,16),L(140,225,140,410),L(300,205,300,410),L(460,235,460,410),Q("M70 740 Q180 680 295 735 T530 735"),leaf(95,660),leaf(490,665)].join(""),
   [R(450,500,75,170,10),L(450,520,525,520),L(450,555,525,555),C(490,590,18),L(490,570,490,610),leaf(160,680),leaf(205,660),leaf(250,680),Q("M110 720 Q230 680 350 720")].join(""),
   [Q("M125 450 l30 -30 l30 30 l-30 30 z"),Q("M275 450 l30 -30 l30 30 l-30 30 z"),Q("M425 450 l30 -30 l30 30 l-30 30 z"),R(105,680,380,24,8),C(175,690,7),C(295,690,7),C(425,690,7),leaf(170,390),leaf(320,390),leaf(470,390)].join(""),
   [window(160,365),window(265,365),window(370,365),leaf(190,565),leaf(245,565),leaf(350,565),leaf(405,565),L(160,610,435,610),L(160,625,435,625),L(160,640,435,640)].join(""),
   [Q("M180 420 Q220 380 260 420 Q300 460 340 420 Q380 380 420 420"),Q("M180 500 Q220 460 260 500 Q300 540 340 500 Q380 460 420 500"),C(220,575,12),C(295,575,12),C(370,575,12),L(195,620,405,620),L(220,650,380,650)].join(""),
   [window(150,450),window(205,450),window(260,450),L(105,630,500,630),L(105,650,500,650),Q("M130 675 H470"),C(160,610,12),C(260,610,12),C(410,610,12),L(460,460,460,520),C(460,440,12)].join(""),
   [Q("M100 600 Q170 520 240 600 Q310 680 380 600 Q450 520 520 600"),leaf(160,550),leaf(205,530),leaf(390,530),leaf(435,550),L(80,650,520,650),L(100,670,500,670),C(295,565,12)].join(""),
   [Q("M95 655 Q170 620 245 655"),Q("M350 655 Q425 620 500 655"),R(130,590,55,35,8),R(410,590,55,35,8),L(160,590,160,550),L(440,590,440,550),C(160,540,10),C(440,540,10),leaf(120,500),leaf(485,500)].join(""),
   [window(140,360),window(220,360),window(300,360),window(380,360),R(210,580,175,35,6),C(250,570,10),C(345,570,10),L(295,615,295,670),leaf(115,670),leaf(470,670)].join(""),
   [window(190,350),window(275,350),window(360,350),L(160,460,435,460),L(160,475,435,475),Q("M115 680 Q180 610 245 680"),Q("M350 680 Q415 610 480 680"),C(295,250,18),L(295,268,295,300)].join(""),
   [Q("M95 600 H500"),Q("M95 625 H500"),L(160,560,160,620),L(440,560,440,620),R(250,515,100,60,8),window(265,525),leaf(125,470),leaf(470,470),C(295,680,15)].join("")
 ][i];
}

function render(book,index){
 const s=book.scenes[index];
 const art=book.slug==="mis-primeros-vehiculos"?vehicle(index):book.slug==="aventura-entre-planetas"?space(index):green(index);
 const detail=book.slug==="aventura-entre-planetas"?spaceExtra(index):book.slug==="pequenas-ideas-planeta-verde"?greenExtra(index):"";
 return '<svg xmlns="http://www.w3.org/2000/svg" width="595" height="842" viewBox="0 0 595 842"><title>'+s[0]+'</title><desc>'+s[1]+'</desc><rect width="595" height="842" fill="#fff"/><g fill="none" stroke="#000" stroke-width="'+book.stroke+'" stroke-linecap="round" stroke-linejoin="round">'+art+detail+'</g></svg>';
}
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(TMP,{recursive:true});
const manifest=[];
for(const book of books){
 const scenes=[];
 book.scenes.forEach((scene,i)=>{
  const filename=book.slug+"-"+String(i+1).padStart(2,"0")+".svg";
  fs.writeFileSync(path.join(OUT,filename),render(book,i),"utf8");
  scenes.push({title:scene[0],description:scene[1],image:"/images/illustrations/"+filename});
 });
 manifest.push({...book,scenes});
}
const manifestPath=path.join(TMP,"spanish-age-books.json");
fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2),"utf8");
execFileSync("python3",[path.join(ROOT,"scripts/build-accessible-pdfs.py"),manifestPath],{stdio:"inherit"});
