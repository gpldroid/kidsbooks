// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const W=595.2756,H=841.8898,BLACK=rgb(0,0,0),WHITE=rgb(1,1,1);
const books=[
{slug:"pequenos-guardianes-del-bosque",title:"Pequeños Guardianes del Bosque",language:"es",welcomeTitle:"¡Hola, pequeño explorador!",welcome:"Descubre el bosque página a página. Colorea árboles, animales y pequeños tesoros de la naturaleza. Usa tus colores favoritos y recuerda observar y cuidar a todos los seres vivos.",back:"Una aventura para colorear entre árboles, animales y naturaleza.",scenes:["Árbol y bellotas","Zorro en el claro","Conejo entre flores","Ardilla y piñas","Búho en una rama","Ciervo en el bosque","Erizo y hojas","Mariposas en el prado","Setas y helechos","Pájaro y nido","Arroyo del bosque","Gran escena del bosque"]},
{slug:"little-ocean-explorers",title:"Little Ocean Explorers",language:"en",welcomeTitle:"Welcome, young explorer!",welcome:"Dive into a friendly ocean adventure. Color sea creatures, coral gardens, and the wonders beneath the waves. Choose your favorite colors and remember to care for our oceans and every living thing.",back:"A cheerful coloring adventure beneath the waves.",scenes:["Friendly whale","Sea turtle","Dolphin and waves","Octopus in the reef","Seahorse and sea grass","Clownfish and coral","Jellyfish drifting","Crab on the shore","Starfish and shells","Penguin by the sea","Underwater garden","Ocean friends together"]}
];
function ln(p,x1,y1,x2,y2,w){p.drawLine({start:{x:x1,y:y1},end:{x:x2,y:y2},thickness:w||2.2,color:BLACK});}
function c(p,x,y,r){p.drawCircle({x,y,size:r,borderColor:BLACK,borderWidth:2.2,color:WHITE});}
function e(p,x,y,rx,ry){p.drawEllipse({x,y,xScale:rx,yScale:ry,borderColor:BLACK,borderWidth:2.2,color:WHITE});}
function t(p,s,x,y,size,font,color){p.drawText(s,{x,y,size,font,color:color||BLACK,maxWidth:W-90,lineHeight:size*1.5});}
function scene(p,n,o){
 const x=297,y=430;
 if(o){p.drawSvgPath("M 55 300 C 130 330 180 270 250 300 C 330 330 390 270 540 305",{borderColor:BLACK,borderWidth:2});}
 else {p.drawSvgPath("M 55 285 C 160 315 230 275 300 292 C 390 315 450 275 540 292",{borderColor:BLACK,borderWidth:2});}
 switch(n){
 case 0: if(o){e(p,x,y,145,76);p.drawSvgPath("M 430 430 L 500 480 L 492 405 Z",{borderColor:BLACK,borderWidth:2.2});c(p,190,450,7);}else{ln(p,x,y-100,x,y+65,8);c(p,x,y+105,72);c(p,250,y+140,38);c(p,345,y+145,42);c(p,275,y-65,18);}break;
 case 1: e(p,x,y,90,58);c(p,400,y+10,35);c(p,410,y+20,5);[0,1,2,3].forEach(k=>c(p,230+(k%2)*125,y-55+Math.floor(k/2)*110,19));break;
 case 2: e(p,x,y,70,58);c(p,350,y+55,45);p.drawSvgPath("M 330 575 Q 300 690 335 680 Q 365 675 360 575",{borderColor:BLACK,borderWidth:2.2});p.drawSvgPath("M 375 575 Q 410 690 430 670 Q 440 645 400 565",{borderColor:BLACK,borderWidth:2.2});c(p,335,455,6);c(p,370,455,6);break;
 case 3: c(p,x,y+20,48);p.drawSvgPath("M 330 480 Q 420 600 450 500 Q 460 420 390 430",{borderColor:BLACK,borderWidth:2.2});c(p,280,450,6);c(p,315,450,6);c(p,210,y-65,28);c(p,390,y-65,28);break;
 case 4: e(p,x,y,78,95);c(p,250,y+25,35);c(p,345,y+25,35);c(p,250,y+25,7);c(p,345,y+25,7);p.drawSvgPath("M 285 420 L 300 395 L 315 420 Z",{borderColor:BLACK,borderWidth:2.2});break;
 case 5: e(p,x,y-15,70,100);c(p,297,y+90,55);ln(p,260,y+130,225,y+205);ln(p,225,y+205,205,y+190);ln(p,335,y+130,370,y+205);ln(p,370,y+205,390,y+190);c(p,275,y+95,5);c(p,320,y+95,5);break;
 case 6: p.drawSvgPath("M 205 390 Q 295 545 390 390 L 420 350 L 185 350 Z",{borderColor:BLACK,borderWidth:2.2});for(let k=0;k<8;k++)ln(p,215+k*22,440,200+k*22,500);c(p,350,380,5);break;
 case 7: e(p,245,470,48,65);e(p,350,470,48,65);e(p,x,y,18,70);p.drawSvgPath("M 290 510 Q 270 570 250 575 M 305 510 Q 330 570 350 575",{borderColor:BLACK,borderWidth:2.2});break;
 case 8: if(o){p.drawSvgPath("M 300 555 L 330 475 L 420 475 L 350 420 L 375 330 L 300 385 L 225 330 L 250 420 L 180 475 L 270 475 Z",{borderColor:BLACK,borderWidth:2.2});}else{for(let k=0;k<3;k++){let q=220+k*80;p.drawSvgPath("M "+(q-35)+" 360 Q "+q+" 460 "+(q+35)+" 360 Z",{borderColor:BLACK,borderWidth:2.2});ln(p,q,360,q,290,5);}}break;
 case 9: e(p,x,y,78,65);p.drawSvgPath("M 220 450 Q 120 550 220 550 M 370 450 Q 470 550 370 550",{borderColor:BLACK,borderWidth:2.2});ln(p,375,445,420,430);c(p,270,450,5);c(p,320,450,5);break;
 case 10: for(let k=0;k<5;k++){c(p,160+k*65,470+(k%2)*45,25);ln(p,160+k*65,445,160+k*65,320);}p.drawSvgPath("M 130 280 Q 220 370 300 280 Q 380 190 470 280",{borderColor:BLACK,borderWidth:2.2});break;
 default: c(p,150,600,38);c(p,450,590,30);e(p,300,400,75,50);c(p,300,460,55);p.drawSvgPath("M 90 260 Q 300 340 510 260",{borderColor:BLACK,borderWidth:2.2});c(p,220,560,22);c(p,390,545,25);
 }
 c(p,110,690,17);c(p,485,680,13);ln(p,100,690,120,690,1.3);ln(p,110,680,110,700,1.3);
}
async function make(book){
 const pdf=await PDFDocument.create(),regular=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 let p=pdf.addPage([W,H]);p.drawRectangle({x:0,y:0,width:W,height:H,color:rgb(.95,.98,.94)});p.drawRectangle({x:22,y:22,width:W-44,height:H-44,borderColor:rgb(.1,.3,.2),borderWidth:5});c(p,300,570,110);c(p,180,650,45);c(p,430,650,45);t(p,book.title,55,350,book.language==="es"?29:36,bold,rgb(.08,.28,.17));t(p,book.language==="es"?"Libro para colorear · 4–8 años":"A Coloring Book · Ages 4–8",95,300,16,bold,rgb(.1,.3,.2));t(p,"12 original coloring scenes",165,95,14,bold,rgb(.1,.3,.2));
 p=pdf.addPage([W,H]);t(p,book.welcomeTitle,55,700,25,bold);t(p,book.welcome,55,620,17,regular);t(p,book.language==="es"?"¡Que empiece la aventura!":"Let the adventure begin!",55,470,18,bold);
 for(let i=0;i<book.scenes.length;i++){p=pdf.addPage([W,H]);scene(p,i,book.language==="en");pdf.addPage([W,H]);}
 p=pdf.addPage([W,H]);t(p,book.back,65,430,20,bold);t(p,book.title,65,385,18,bold);pdf.setTitle(book.title);pdf.setAuthor("KidsBooks");pdf.setSubject("Original children's coloring book");
 fs.writeFileSync(path.join(ROOT,"public/books",book.slug+".pdf"),await pdf.save());console.log("Generated "+book.slug+".pdf: "+pdf.getPageCount()+" A4 pages");
}
fs.mkdirSync(path.join(ROOT,"public/books"),{recursive:true});for(const b of books)await make(b);
