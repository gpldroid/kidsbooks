// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/images/illustrations");
const COVERS = path.join(ROOT, "public/images/covers");
const CONTENT = path.join(ROOT, "src/content/books");
const BRIEFS = path.join(ROOT, "docs/briefs");
const TMP = path.join(ROOT, ".tmp");
const books = [
 {slug:"ritmos-y-sonidos",title:"Ritmos y sonidos",age:"4-6",category:"Música",stroke:7.4,level:1,color:"#7c3aed",welcomeTitle:"¡Vamos a hacer música!",welcome:"Descubre instrumentos, ritmos y sonidos. Observa cada dibujo y dale vida con tus colores favoritos.",back:"Cada sonido puede convertirse en una nueva aventura.",goal:"Reconocer instrumentos musicales y explorar de forma lúdica el ritmo y los sonidos.",scenes:["Tambor alegre","Guitarra de seis cuerdas","Maracas gemelas","Piano de teclas grandes","Trompeta brillante","Xilófono de colores","Flauta dulce","Acordeón musical","Campana de mano","Arpa pequeña","Platillos musicales","Orquesta infantil"]},
 {slug:"puentes-y-grandes-construcciones",title:"Puentes y grandes construcciones",age:"6-8",category:"Ingeniería",stroke:5.8,level:2,color:"#0f766e",welcomeTitle:"¡Construyamos ideas!",welcome:"Explora puentes, torres y estructuras. Fíjate en las formas que ayudan a mantener cada construcción firme y segura.",back:"La ingeniería transforma ideas en lugares que conectan a las personas.",goal:"Identificar formas y estructuras básicas presentes en construcciones y puentes.",scenes:["Puente de arco sobre el río","Puente colgante","Puente levadizo","Torre de observación","Faro junto al mar","Estación de tren","Acueducto de piedra","Cúpula de museo","Grúa en una obra","Casa sobre pilotes","Puente de madera","Ciudad de puentes"]},
 {slug:"atlas-de-tierra-y-mapas",title:"Atlas de la Tierra y los mapas",age:"8-10",category:"Geografía",stroke:4.7,level:3,color:"#2563eb",welcomeTitle:"¡Explora nuestro planeta!",welcome:"Lee el paisaje con atención: montañas, ríos, costas y mapas cuentan historias sobre cómo es nuestro planeta.",back:"Cada mapa abre una puerta para conocer mejor la Tierra.",goal:"Reconocer paisajes y elementos cartográficos básicos mediante escenas ilustradas.",scenes:["Rosa de los vientos","Mapa de montañas y valles","Río desde su nacimiento al mar","Costa con acantilados","Volcán y capas de la Tierra","Desierto de dunas","Bosque de montaña","Llanura y campos","Islas y archipiélagos","Globo terráqueo con meridianos","Mapa topográfico","Paisajes del planeta"] },
 {slug:"mi-cuerpo-y-mis-sentidos",title:"Mi cuerpo y mis cinco sentidos",age:"3-4",category:"Cuerpo humano",stroke:7.8,level:1,color:"#e87955",welcomeTitle:"¡Descubro mi cuerpo!",welcome:"Conoce las partes de tu cuerpo y descubre cómo ves, escuchas, hueles, saboreas y tocas el mundo.",back:"Tu cuerpo es especial: cuídalo y sigue descubriendo.",goal:"Identificar partes externas del cuerpo y relacionarlas con los cinco sentidos mediante dibujos sencillos.",scenes:["Mi cara y sus partes","Ojos que observan","Orejas que escuchan","Nariz que huele una flor","Manos que sienten texturas","Lengua y sabores","Pies que caminan","Corazón que late","Higiene de manos","Cepillo y dientes sanos","Movimiento y estiramiento","Mi cuerpo completo"] },
 {slug:"aventura-en-el-oceano",title:"Aventura en el océano",age:"4-6",category:"Océanos",stroke:7.1,level:1,color:"#0284c7",welcomeTitle:"¡Bajo el mar!",welcome:"Nada entre peces, tortugas y corales. Descubre la vida marina con dibujos amplios y fáciles de colorear.",back:"El océano es un hogar que todos debemos cuidar.",goal:"Reconocer animales y hábitats marinos y fomentar el cuidado del océano.",scenes:["Tortuga marina","Delfín saltarín","Ballena gigante","Pulpo de ocho brazos","Caballito de mar","Pez payaso y anémona","Estrella de mar","Cangrejo de playa","Medusa flotante","Arrecife de coral","Submarino explorador","Playa limpia y océano sano"] },
 {slug:"numeros-formas-y-patrones",title:"Números, formas y patrones",age:"6-8",category:"Matemáticas",stroke:5.6,level:2,color:"#7c3aed",welcomeTitle:"¡Juega con las matemáticas!",welcome:"Cuenta, compara y descubre figuras geométricas. Cada página convierte los números y las formas en un reto visual.",back:"Las matemáticas están en todas partes: observa, cuenta y crea.",goal:"Practicar conteo, reconocimiento de formas, simetría y patrones visuales con actividades ilustradas.",scenes:["Contamos del uno al diez","Círculos, cuadrados y triángulos","Rectángulos en la ciudad","Estrellas y simetría","Patrones que se repiten","Suma con frutas","Resta con globos","Figuras dentro de figuras","Laberinto de números","Construcción con bloques","Mitades y formas simétricas","Diseña tu propio mosaico"] },
 {slug:"pequenos-inventores-robotica",title:"Pequeños inventores: robots y tecnología",age:"8-10",category:"Robótica",stroke:4.6,level:3,color:"#0f766e",welcomeTitle:"¡Imagina, diseña e inventa!",welcome:"Explora robots, sensores, engranajes y circuitos. Observa cómo las ideas se convierten en máquinas que ayudan a las personas.",back:"Una buena invención empieza con una pregunta y mucha curiosidad.",goal:"Introducir conceptos básicos de robótica, sensores, mecanismos y pensamiento computacional sin requerir dispositivos.",scenes:["Robot ayudante en casa","Brazo robótico articulado","Ruedas y engranajes","Sensor que detecta obstáculos","Circuito eléctrico sencillo","Robot explorador del espacio","Dron y sus hélices","Mano mecánica","Semáforo programable","Laberinto de instrucciones","Máquina que recicla","Diseña tu propio robot"] }

, {slug:"pandilla-del-bosque-para-colorear",title:"La pandilla del bosque: amigos para colorear",age:"3-5",category:"Amigos del bosque",stroke:8.0,level:1,color:"#16a34a",welcomeTitle:"¡Hola, amigos del bosque!",welcome:"Conoce animales simpáticos del bosque. Los dibujos tienen formas grandes y líneas claras para que los más pequeños disfruten coloreando.",back:"Cada amigo del bosque tiene algo especial. ¡Sigue creando!",goal:"Reconocer animales del bosque y desarrollar la coordinación motriz mediante personajes originales de formas amplias y sencillas.",scenes:["Osito con una gran sonrisa","Zorrito entre hojas grandes","Búho de ojos redondos","Conejita junto a una zanahoria","Gatito explorador","Tortuga con caparazón sencillo","Ranita sobre una hoja","Erizo con púas redondeadas","Mapache curioso","Ciervo joven del bosque","Pingüino con bufanda","La pandilla reunida en el claro"]},
 {slug:"superheroes-de-barrio-para-colorear",title:"Superhéroes del barrio: colorea y ayuda",age:"6-8",category:"Héroes cotidianos",stroke:6.0,level:2,color:"#2563eb",welcomeTitle:"¡El barrio necesita tus ideas!",welcome:"Acompaña a un equipo de héroes originales que resuelven problemas ayudando a sus vecinos, cuidando la ciudad y trabajando en equipo.",back:"La mejor superhabilidad es ayudar a los demás.",goal:"Fomentar la cooperación, la creatividad y la resolución pacífica de problemas mediante superhéroes originales y situaciones cotidianas.",scenes:["Capitana Brisa con capa al viento","Rayo Azul arregla una farola","La inventora Turbo crea un vehículo","Guardián Verde planta árboles","Doctora Nube ayuda a un cachorro","Equipo rescata un balón de un árbol","Héroe Puente une dos calles","Robot Amigo recoge residuos","Patrulla ordena la biblioteca","Equipo protege un parque","Diseñadora Luz construye una rampa","Todos celebran una ciudad amable"]},
 {slug:"reinos-magicos-personajes-para-colorear",title:"Reinos mágicos: dragones, hadas y aventuras",age:"9-12",category:"Mundos mágicos",stroke:4.9,level:3,color:"#7c3aed",welcomeTitle:"¡Cruza la puerta de la fantasía!",welcome:"Explora castillos, criaturas mágicas y viajeros de tierras imaginarias. Cada escena invita a inventar historias mientras coloreas.",back:"En cada reino fantástico comienza una historia nueva.",goal:"Estimular la imaginación narrativa y la atención al detalle mediante criaturas y personajes fantásticos de creación original.",scenes:["Dragón joven sobre una torre","Hada jardinera con alas de hojas","Sirena en un palacio submarino","Mago viajero y su biblioteca","Grifo guardián de un puente","Unicornio en el jardín lunar","Duende artesano en su taller","Fénix entre nubes","Caballera del reino de cristal","Gigante amable y su castillo","Bosque encantado con sus guardianes","Consejo de criaturas mágicas"]},
 {slug:"personajes-fantasticos-detalle-para-colorear",title:"Personajes fantásticos: colección de arte para colorear",age:"12+ y adultos",category:"Fantasía detallada",stroke:3.8,level:3,color:"#0f766e",welcomeTitle:"Un espacio para crear a tu manera",welcome:"Una colección de personajes originales con vestuario, ornamentos y escenarios elaborados. Disfruta una experiencia de coloreado pausada y creativa.",back:"No hay una única forma de dar color a la imaginación.",goal:"Ofrecer una actividad creativa relajante para adolescentes y adultos mediante personajes originales, composiciones ornamentales y patrones de complejidad elevada.",scenes:["Guardiana del jardín de estrellas","Viajero de los relojes antiguos","Reina de las mariposas geométricas","Músico de la ciudad flotante","Arquitecta de jardines imposibles","Exploradora de bibliotecas secretas","Dragón ornamental entre flores","Astrónoma de constelaciones","Dama del bosque de cristal","Guardián de máscaras y mosaicos","Navegante de mares celestes","Galería de personajes y motivos decorativos"]}

];
const svgOpen=(title,desc,body,stroke)=>`<svg xmlns="http://www.w3.org/2000/svg" width="595" height="842" viewBox="0 0 595 842"><title>${title}</title><desc>${desc}</desc><rect width="595" height="842" fill="#fff"/><g fill="none" stroke="#000" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
const C=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`, R=(x,y,w,h,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`, L=(x,y,a,b)=>`<path d="M${x} ${y} L${a} ${b}"/>`, P=(p)=>`<polygon points="${p}"/>`, Q=(d)=>`<path d="${d}"/>`, E=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
function sceneArt(book,i){
 const base=[
  C(295,430,145)+R(250,530,90,90,10)+L(295,575,295,680)+L(220,680,370,680),
  R(170,390,255,130,18)+L(220,390,220,520)+L(280,390,280,520)+L(340,390,340,520)+C(210,555,28)+C(385,555,28)+L(295,390,295,260),
  C(220,460,90)+C(370,460,90)+L(220,370,370,370)+L(220,550,370,550)+L(295,370,295,550),
  R(150,300,295,340,14)+Array.from({length:7},(_,k)=>L(150+k*42,500,150+k*42,640)).join("")+L(150,500,445,500),
  Q("M295 240 L390 620 H200 Z")+L(245,480,345,480)+L(260,550,330,550)+C(295,365,18),
  R(150,400,295,180,12)+Array.from({length:7},(_,k)=>L(170+k*38,400,170+k*38,580)).join("")+L(150,460,445,460)+L(150,520,445,520),
  Q("M295 260 Q245 340 295 420 Q345 500 295 610")+L(295,260,295,610)+C(295,430,28),
  R(190,350,215,260,16)+L(295,350,295,610)+L(190,480,405,480)+L(190,610,405,610)+L(190,350,405,350),
  C(295,440,125)+L(295,315,295,565)+L(170,440,420,440)+L(205,350,385,530)+L(385,350,205,530),
  Q("M180 620 Q295 250 410 620")+L(180,620,410,620)+L(245,490,345,490)+L(265,410,325,410),
  C(220,440,65)+C(370,440,65)+L(285,440,305,440)+L(220,375,220,505)+L(370,375,370,505),
  [0,1,2,3].map(k=>R(125+(k%2)*175,300+Math.floor(k/2)*190,150,150,10)).join("")+L(295,260,295,680)
 ];
 const detail=book.level===1?"":book.level===2?Array.from({length:3},(_,k)=>C(190+k*105,250+(k%2)*40,12)).join(""):Array.from({length:6},(_,k)=>C(125+(k%3)*170,230+Math.floor(k/3)*400,9)).join("")+Q("M100 700 H495");
 let art=base[i];
 if(book.category==="Música"){ // instrument-specific additions
  art += [Q("M180 360 Q295 250 410 360"),Q("M295 280 L295 640 M250 310 L340 310"),C(150,260,25)+C(445,260,25),R(240,280,110,90,18),Q("M190 330 Q295 260 400 330"),Array.from({length:5},(_,k)=>L(190+k*52,330,190+k*52,640)).join(""),Q("M295 250 Q210 390 295 610"),Array.from({length:4},(_,k)=>R(220+k*38,400,28,180,5)).join(""),C(295,260,30)+L(295,290,295,620),Q("M160 580 Q295 260 430 580"),C(190,400,45)+C(400,400,45),Array.from({length:4},(_,k)=>C(190+k*75,440,28)).join("")][i];
 } else if(book.category==="Cuerpo humano"){
  art += [C(295,350,95)+C(260,330,12)+C(330,330,12)+Q("M260 390 Q295 420 330 390"),E(295,420,105,155)+L(190,400,110,520)+L(400,400,485,520),C(295,320,80)+C(265,310,10)+C(325,310,10)+Q("M270 355 Q295 375 320 355"),Q("M295 260 L295 620")+L(180,390,410,390),Q("M295 260 Q220 350 295 430 Q370 510 295 620"),R(210,420,175,130,25)+C(260,475,12)+C(330,475,12),Q("M295 280 Q210 400 220 570 M295 280 Q380 400 370 570"),C(295,430,100)+Q("M230 430 Q295 360 360 430"),R(210,400,170,90,25)+L(245,400,245,490)+L(345,400,345,490),Q("M190 350 Q295 250 400 350")+Q("M190 500 Q295 600 400 500"),E(295,430,130,180),C(295,430,110)+L(295,320,295,540)][i];
 } else if(book.category==="Océanos"){
  art += [Q("M100 570 Q180 500 260 570 T420 570 T520 570")+C(295,350,65),Q("M120 520 Q220 430 320 520 T500 520")+C(295,350,55)+L(295,295,295,240),E(295,420,150,75)+Q("M180 420 L110 350 L110 490 Z"),C(295,430,95)+Q("M200 430 Q295 500 390 430"),Q("M295 280 Q180 380 295 620 Q410 380 295 280"),C(295,420,70)+Array.from({length:5},(_,k)=>L(180+k*58,560,180+k*58,640)).join(""),R(210,360,170,110,25)+L(210,415,160,360)+L(380,415,430,360),C(295,420,85)+C(265,400,10)+C(325,400,10),Q("M100 600 Q200 520 300 600 T500 600")+C(295,350,70),Q("M100 620 Q180 560 260 620 T420 620 T520 620")+C(295,390,100),Q("M100 580 Q200 500 300 580 T500 580")+C(295,350,80),Q("M100 640 Q200 560 300 640 T500 640")+C(295,400,60)][i];
 } else if(book.category==="Matemáticas"){
  art += [Array.from({length:10},(_,k)=>C(140+(k%5)*80,360+Math.floor(k/5)*130,18)).join(""),C(200,420,60)+R(330,360,120,120)+P("260,560 200,670 320,670"),R(150,350,110,110)+R(335,350,110,110)+L(260,405,335,405),P("295,280 330,380 440,380 350,445 385,555 295,490 205,555 240,445 150,380 260,380"),Array.from({length:6},(_,k)=>R(110+k*65,420+(k%2)*50,45,45,5)).join(""),C(190,420,35)+C(295,420,35)+C(400,420,35)+L(225,420,260,420)+L(330,420,365,420),C(180,420,30)+C(295,420,30)+C(410,420,30)+L(220,420,265,420)+L(325,420,380,420),R(150,350,120,120)+C(380,410,60)+P("295,520 240,630 350,630"),Q("M120 330 L475 330 L475 620 L120 620 Z")+Array.from({length:4},(_,k)=>L(120,390+k*60,475,390+k*60)).join(""),P("295,300 420,520 170,520")+L(295,300,295,520),Array.from({length:4},(_,k)=>C(180+(k%2)*230,350+Math.floor(k/2)*180,55)).join(""),P("295,300 390,430 295,560 200,430")][i];
 } else if(book.category==="Robótica"){
  art += [R(210,320,175,180,28)+C(255,390,13)+C(345,390,13)+Q("M260 450 Q295 475 330 450"),R(220,300,155,150,18)+L(220,360,160,420)+L(375,360,430,420)+L(260,450,230,580)+L(335,450,365,580),Array.from({length:4},(_,k)=>C(220+k*50,430,28)).join("")+L(220,430,370,430),C(295,400,90)+Q("M210 400 L160 350 M380 400 L430 350"),R(180,330,235,180,12)+L(210,370,385,370)+L(210,420,385,420)+L(210,470,385,470),C(295,400,75)+L(295,325,295,475)+L(220,400,370,400),C(295,420,65)+[0,1,2,3].map(k=>L(295,420,295+Math.cos(k*Math.PI/2)*145,420+Math.sin(k*Math.PI/2)*145)).join(""),R(250,330,90,170,15)+C(295,370,12)+C(295,430,12)+C(295,490,12),Q("M130 600 L130 350 L465 350 L465 600")+Q("M190 400 L250 480 L330 400 L400 500"),R(170,320,255,200,20)+L(170,420,425,420)+L(295,320,295,520),Q("M150 600 L220 350 L370 350 L445 600")+C(295,420,45),R(210,330,175,180,25)+C(260,390,12)+C(330,390,12)+Q("M250 455 Q295 490 340 455"),R(230,360,135,120,18)+L(295,360,295,480)][i];

 } else if(book.category==="Amigos del bosque"){
  const faces=[
   C(295,430,115)+C(205,325,48)+C(385,325,48)+E(295,465,62,48)+C(255,415,13)+C(335,415,13)+Q("M270 480 Q295 505 320 480"),
   C(295,440,105)+P("205,360 220,250 285,345")+P("305,345 370,250 385,360")+Q("M380 470 Q500 420 455 560 Q420 610 360 545")+C(260,425,12)+C(330,425,12)+E(295,475,38,28),
   C(295,420,125)+C(235,350,55)+C(355,350,55)+C(255,410,28)+C(335,410,28)+C(255,410,10)+C(335,410,10),
   C(295,470,100)+E(235,330,28,125)+E(355,330,28,125)+C(260,445,12)+C(330,445,12)+Q("M270 500 Q295 525 320 500"),
   C(295,445,100)+C(235,355,35)+C(355,355,35)+C(260,425,12)+C(330,425,12)+Q("M275 480 L315 480")+Q("M190 460 L145 445 M400 460 L445 445"),
   E(295,455,110,90)+Q("M200 440 Q295 320 390 440 Q420 520 295 560 Q170 520 200 440")+C(260,420,12)+C(330,420,12),
   C(295,440,105)+C(230,345,45)+C(360,345,45)+C(260,420,14)+C(330,420,14)+Q("M260 485 Q295 515 330 485"),
   C(295,450,105)+Array.from({length:9},(_,k)=>Q(`M${205+k*22} 380 l-12 -45 l25 18`)).join("")+C(260,430,12)+C(330,430,12),
   C(295,445,105)+E(295,480,55,38)+Q("M205 400 Q245 350 280 395 M315 395 Q355 350 390 400")+C(260,420,12)+C(330,420,12),
   C(295,440,100)+Q("M220 380 L180 270 L255 350 M370 380 L410 270 L335 350")+C(260,420,12)+C(330,420,12),
   E(295,455,90,125)+C(255,410,12)+C(335,410,12)+Q("M265 480 Q295 505 325 480"),
   C(180,420,65)+C(295,390,80)+C(410,420,65)+C(155,400,18)+C(205,400,18)+C(270,370,15)+C(320,370,15)+C(390,400,18)+C(430,400,18)
  ]; art += faces[i]+Q("M190 570 Q295 650 400 570");
 } else if(book.category==="Héroes cotidianos"){
  const masks=[Q("M220 345 L180 270 L255 305 M370 345 L410 270 L335 305"),Q("M220 350 L160 290 L250 315 M370 350 L430 290 L340 315"),R(220,300,150,135,22),Q("M230 335 L185 265 L260 300 M360 335 L405 265 L330 300"),C(245,355,28)+C(345,355,28),Q("M245 300 L295 230 L345 300"),Q("M295 260 L220 400 L370 400 Z"),R(220,300,150,145,25),Q("M230 330 L190 250 L270 300"),Q("M230 330 L180 250 L275 300"),Q("M230 330 L190 250 L270 300"),[0,1,2].map(k=>C(175+k*120,370,55)).join("")]; 
  art += C(295,355,72)+masks[i]+C(265,355,11)+C(325,355,11)+Q("M270 395 Q295 415 320 395")+R(230,445,130,150,22)+Q("M230 480 L155 590 M360 480 L435 590")+P("295,455 330,500 295,545 260,500");
 } else if(book.category==="Mundos mágicos"){
  const forms=[
   Q("M190 560 Q180 360 295 300 Q410 360 400 560")+P("220,330 250,230 285,315")+P("305,315 340,230 370,330"),
   C(295,360,60)+E(200,400,90,45)+E(390,400,90,45)+Q("M250 430 Q295 480 340 430"),
   C(295,350,65)+Q("M250 410 Q295 450 340 410")+Q("M295 415 Q200 500 180 650 Q295 600 410 650"),
   C(295,370,65)+P("220,330 295,210 370,330")+Q("M220 440 Q295 510 370 440"),
   C(295,360,65)+Q("M235 320 Q190 250 155 300 M355 320 Q400 250 435 300"),
   C(295,355,65)+Q("M240 320 Q295 200 350 320")+Q("M230 440 Q295 490 360 440"),
   C(295,370,65)+Q("M240 320 L210 245 L285 300 M350 320 L380 245 L305 300"),
   Q("M295 230 Q170 340 235 470 Q295 560 355 470 Q420 340 295 230"),
   C(295,360,68)+P("235,330 180,240 270,290")+P("355,330 410,240 320,290"),
   C(295,355,80)+Q("M215 350 L160 250 L265 300 M375 350 L430 250 L325 300"),
   Q("M100 620 Q150 430 250 520 Q295 380 350 520 Q450 430 495 620"),
   [0,1,2,3].map(k=>C(170+(k%2)*250,360+Math.floor(k/2)*170,55)).join("")
  ]; art += forms[i]+C(270,390,10)+C(320,390,10)+Q("M260 445 Q295 475 330 445")+Q("M220 500 Q295 580 370 500");
 } else if(book.category==="Fantasía detallada"){
  const ornament=Array.from({length:12},(_,k)=>C(155+(k%4)*95,520+Math.floor(k/4)*48,12)).join("")+Array.from({length:8},(_,k)=>Q(`M${190+k*30} 250 q18 -35 36 0`)).join("");
  const silhouettes=[
   Q("M230 330 Q180 240 220 220 Q270 250 260 300 M360 330 Q410 240 370 220 Q320 250 330 300"),
   P("220,300 295,190 370,300")+Q("M220 440 Q295 500 370 440"),
   E(190,390,70,110)+E(400,390,70,110)+Q("M240 430 Q295 480 350 430"),
   Q("M225 330 Q295 220 365 330")+Q("M240 430 Q295 470 350 430"),
   Q("M220 300 Q170 220 240 240 M370 300 Q420 220 350 240"),
   Q("M230 320 Q200 230 270 220 M360 320 Q390 230 320 220"),
   Q("M220 300 Q180 220 260 230 M370 300 Q410 220 330 230"),
   Q("M225 300 Q150 220 190 200 M365 300 Q440 220 400 200"),
   P("220,310 190,210 270,280")+P("370,310 400,210 320,280"),
   Q("M220 300 Q160 210 250 230 M370 300 Q430 210 340 230"),
   Q("M220 300 Q150 240 210 200 M370 300 Q440 240 380 200"),
   [0,1,2,3,4].map(k=>C(120+k*90,370+(k%2)*45,42)).join("")
  ]; art += C(295,350,70)+silhouettes[i]+Q("M235 440 Q295 490 355 440")+ornament;
 } else if(book.category==="Ingeniería"){
  art += [Q("M140 560 Q295 180 455 560"),Q("M130 400 L465 400 M160 350 L435 350"),L(150,520,445,520)+L(190,400,190,620)+L(400,400,400,620),R(210,250,175,75,8),Q("M120 620 L475 620"),Q("M150 600 L220 320 L295 600 L370 320 L445 600"),Array.from({length:5},(_,k)=>L(150+k*74,420,220+k*40,620)).join(""),Q("M120 500 Q295 350 475 500"),R(210,300,175,300,10)+L(210,400,385,400),Q("M150 620 L295 280 L445 620"),Q("M100 580 L495 580")+Q("M150 580 L250 380 L345 380 L445 580"),Q("M120 620 L120 420 L295 250 L475 420 L475 620")][i];
 } else {
  art += [Q("M295 260 L295 610 M160 435 L430 435"),Q("M100 620 Q200 450 280 550 T500 420"),Q("M110 300 Q200 400 295 500 T490 650"),Q("M90 580 Q190 430 270 520 T500 360"),Q("M295 250 L220 430 L295 610 L370 430 Z"),Q("M80 650 Q160 540 240 650 T400 650 T520 650"),Q("M90 620 Q180 420 295 620 T500 620"),Q("M80 600 H515 M120 520 H475 M160 440 H435"),[0,1,2,3].map(k=>C(180+k*80,420+(k%2)*60,34)).join(""),E(295,440,145,95)+L(295,345,295,535),Q("M90 650 Q200 520 295 600 T500 480"),Q("M100 600 Q180 300 295 450 Q410 300 495 600")][i];
 }
 return art+detail;
}
function cover(book){
 const accent=book.color;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><rect width="900" height="1200" fill="#f8fafc"/><rect x="35" y="35" width="830" height="1130" rx="44" fill="${accent}"/><circle cx="450" cy="560" r="270" fill="#fff" opacity=".96"/><g transform="translate(155 130)" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">${sceneArt(book,0)}</g><text x="450" y="150" text-anchor="middle" font-family="sans-serif" font-size="46" font-weight="700" fill="#fff">${book.title}</text><text x="450" y="1060" text-anchor="middle" font-family="sans-serif" font-size="42" fill="#fff">Libro para colorear · ${book.age} años</text></svg>`;
}
function frontmatter(book){
 const keywords=[book.title.toLocaleLowerCase("es"),book.category.toLocaleLowerCase("es")+" para colorear","libro infantil para imprimir","actividades creativas en PDF"];
 return `---
title: "${book.title}"
slug: "${book.slug}"
description: "Doce escenas originales de ${book.category.toLocaleLowerCase("es")} para observar, aprender y colorear con actividades adecuadas a la edad."
age: "${book.age}"
language: "es"
pages: 27
category: "${book.category}"
keywords:
${keywords.map(k=>"  - \""+k+"\"").join("\n")}
characters: []
cover: "/images/covers/${book.slug}.svg"
featured: false
pdf: "/books/${book.slug}.pdf"
accessibilityTagged: true
draft: false
publishedAt: "2026-12-05"
---

${book.goal} El libro incluye doce ilustraciones vectoriales originales, bienvenida breve y reversos protectores para impresión a doble cara.
`;
}
function brief(book){
 const rows=[ "| Página | Tipo | Escena / contenido | Texto | ¿Debe quedar en blanco? |","|---:|---|---|---|---|" ,"| 1 | Portada | Portada temática a color | "+book.title+" | No |","| 2 | Bienvenida | Presentación breve y orientación | "+book.welcomeTitle+" | No |"];
 book.scenes.forEach((s,i)=>{rows.push("| "+(3+i*2)+" | Ilustración "+String(i+1).padStart(2,"0")+" | "+s+" | Sin texto | No |");rows.push("| "+(4+i*2)+" | Reverso protector "+String(i+1).padStart(2,"0")+" | Página completamente blanca | — | Sí |");});
 rows.push("| 27 | Contraportada | Cierre editorial | "+book.back+" | No |");
 return `# Brief de producción — ${book.title}

## Identificación
- Slug: ${book.slug}
- Tema: ${book.category}
- Idioma: español (es-ES)
- Edad: ${book.age} años
- Objetivo: ${book.goal}
- Ilustraciones: 12 escenas únicas

## Especificación
- A4 vertical, vectores SVG, margen seguro mínimo 10 mm.
- Interior blanco puro y contorno negro; sin sombras, degradados, marcas ni texto en dibujos.
- Bienvenida y contraportada incluidas; reverso blanco tras cada ilustración.
- Total: 27 páginas (2 × 12 + 3).

## Dirección visual
- Grosor SVG: ${book.stroke} unidades, calibrado para el grupo de edad.
- ${book.level===1?"Formas amplias, contornos gruesos y pocos elementos secundarios.":book.level===2?"Composición con protagonista y varios detalles medianos.":"Mayor densidad de elementos, patrones y relaciones espaciales sin saturar el área coloreable."}
- Una escena por página, centrada y sin recortes.

## Mapa completo de páginas
${rows.join("\n")}

## Derechos y revisión
- Arte vectorial original generado dentro del repositorio; sin imágenes, marcas o personajes de terceros.
- [ ] Revisar las 27 páginas visualmente.
- [ ] Confirmar páginas protectoras vacías y dimensiones A4.
- [ ] Ejecutar npm test, npm run validate, npm run check y npm run build.
- [ ] Ejecutar veraPDF PDF/UA-1 y verificar las fichas y descargas públicas.
- [ ] Realizar prueba física y lector de pantalla cuando sea posible.
`;
}
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(COVERS,{recursive:true});fs.mkdirSync(CONTENT,{recursive:true});fs.mkdirSync(BRIEFS,{recursive:true});fs.mkdirSync(TMP,{recursive:true});
const manifest=[];
for(const book of books){
 const scenes=book.scenes.map((title,i)=>{const filename=book.slug+"-"+String(i+1).padStart(2,"0")+".svg";const description=title+"; ilustración original de "+book.category.toLocaleLowerCase("es")+" para niños de "+book.age+" años.";fs.writeFileSync(path.join(OUT,filename),svgOpen(title,description,sceneArt(book,i),book.stroke));return {title,description,image:"/images/illustrations/"+filename};});
 const coverFile=book.slug+".svg";fs.writeFileSync(path.join(COVERS,coverFile),cover(book));
 fs.writeFileSync(path.join(CONTENT,book.slug+".md"),frontmatter(book));
 fs.writeFileSync(path.join(BRIEFS,book.slug+".md"),brief(book));
 manifest.push({...book,language:"es",coverImage:"/images/covers/"+coverFile,scenes});
}
// Validate every SVG generated in this batch before PDF/site builds can consume it.
const svgFiles=[...books.map(book=>path.join(COVERS,book.slug+".svg")),...books.flatMap(book=>book.scenes.map((_,i)=>path.join(OUT,book.slug+"-"+String(i+1).padStart(2,"0")+".svg")))];
execFileSync("python3",["-c","import sys,xml.etree.ElementTree as ET; [ET.parse(p) for p in sys.argv[1:]]",...svgFiles],{stdio:"inherit"});
const manifestPath=path.join(TMP,"spanish-discovery-books.json");fs.writeFileSync(manifestPath,JSON.stringify(manifest,null,2));
execFileSync("python3",[path.join(ROOT,"scripts/build-accessible-pdfs.py"),manifestPath],{stdio:"inherit"});
