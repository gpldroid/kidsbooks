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
 {slug:"atlas-de-tierra-y-mapas",title:"Atlas de la Tierra y los mapas",age:"8-10",category:"Geografía",stroke:4.7,level:3,color:"#2563eb",welcomeTitle:"¡Explora nuestro planeta!",welcome:"Lee el paisaje con atención: montañas, ríos, costas y mapas cuentan historias sobre cómo es nuestro planeta.",back:"Cada mapa abre una puerta para conocer mejor la Tierra.",goal:"Reconocer paisajes y elementos cartográficos básicos mediante escenas ilustradas.",scenes:["Rosa de los vientos","Mapa de montañas y valles","Río desde su nacimiento al mar","Costa con acantilados","Volcán y capas de la Tierra","Desierto de dunas","Bosque de montaña","Llanura y campos","Islas y archipiélagos","Globo terráqueo con meridianos","Mapa topográfico","Paisajes del planeta"] }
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
