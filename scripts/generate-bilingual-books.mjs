// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const W=595.2756,H=841.8898,BLACK=rgb(0,0,0);
const books=[
{slug:"pequenos-guardianes-del-bosque",title:"Pequeños Guardianes del Bosque",language:"es",welcomeTitle:"¡Hola, pequeño explorador!",welcome:"Descubre el bosque página a página. Colorea árboles, animales y pequeños tesoros de la naturaleza. Usa tus colores favoritos y recuerda observar y cuidar a todos los seres vivos.",back:"Una aventura para colorear entre árboles, animales y naturaleza.",scenes:["Árbol y bellotas","Zorro en el claro","Conejo entre flores","Ardilla y piñas","Búho en una rama","Ciervo en el bosque","Erizo y hojas","Mariposas en el prado","Setas y helechos","Pájaro y nido","Arroyo del bosque","Gran escena del bosque"]},
{slug:"little-ocean-explorers",title:"Little Ocean Explorers",language:"en",welcomeTitle:"Welcome, young explorer!",welcome:"Dive into a friendly ocean adventure. Color sea creatures, coral gardens, and the wonders beneath the waves. Choose your favorite colors and remember to care for our oceans and every living thing.",back:"A cheerful coloring adventure beneath the waves.",scenes:["Friendly whale","Sea turtle","Dolphin and waves","Octopus in the reef","Seahorse and sea grass","Clownfish and coral","Jellyfish drifting","Crab on the shore","Starfish and shells","Penguin by the sea","Underwater garden","Ocean friends together"]}
];
function ln(p,x1,y1,x2,y2,w){p.drawLine({start:{x:x1,y:y1},end:{x:x2,y:y2},thickness:w||2.2,color:BLACK});}
function c(p,x,y,r){p.drawCircle({x,y,size:r,borderColor:BLACK,borderWidth:2.2});}
function e(p,x,y,rx,ry){p.drawEllipse({x,y,xScale:rx,yScale:ry,borderColor:BLACK,borderWidth:2.2});}
function t(p,s,x,y,size,font,color){p.drawText(s,{x,y,size,font,color:color||BLACK,maxWidth:W-90,lineHeight:size*1.5});}
function pth(p,d,w=2.2){p.drawSvgPath(d,{borderColor:BLACK,borderWidth:w});}
function scene(p,n,o){
 const g=BLACK;
 if(!o){
  switch(n){
   case 0: // oak tree with acorns
    pth(p,"M 250 250 Q 280 340 270 430 L 245 520 L 350 520 L 325 430 Q 315 340 345 250");
    pth(p,"M 285 420 Q 210 500 180 570 M 315 420 Q 390 500 425 565");
    [[220,570,55],[290,625,68],[365,575,58],[255,675,42],[345,680,45]].forEach(a=>e(p,a[0],a[1],a[2],a[2]*.85));
    pth(p,"M 270 270 Q 230 220 210 250 M 320 280 Q 365 220 390 255");
    c(p,190,310,14);c(p,405,335,14);pth(p,"M 190 296 L 190 280 M 405 321 L 405 305");
    for(let k=0;k<5;k++)pth(p,"M "+(225+k*30)+" 520 q 15 -30 30 0",1.5);
    break;
   case 1: // fox
    pth(p,"M 170 390 Q 220 500 350 455 Q 395 440 420 390 Q 455 420 465 500 Q 430 570 365 500 Q 280 555 195 480 Z");
    e(p,335,440,92,58);pth(p,"M 365 465 Q 400 520 445 500 Q 430 445 390 425");
    pth(p,"M 370 470 Q 385 555 425 585 L 465 555 L 455 480");
    pth(p,"M 385 510 L 410 585 L 445 585 L 425 510");
    pth(p,"M 235 410 L 245 520 L 280 520 L 285 445 M 300 450 L 305 530 L 340 530 L 345 455");
    pth(p,"M 365 475 L 380 385 L 420 430 L 450 390 L 455 485 Z");
    c(p,405,455,5);pth(p,"M 435 480 l 20 8 -20 8");
    pth(p,"M 150 350 q 25 -35 50 0 M 460 340 q 25 -35 50 0",1.6);
    break;
   case 2: // rabbit
    e(p,290,395,95,65);e(p,385,455,48,48);
    pth(p,"M 360 490 Q 335 625 375 665 Q 405 675 395 500 M 405 495 Q 425 615 455 630 Q 480 630 450 490");
    e(p,205,365,25,25);pth(p,"M 210 370 Q 150 410 170 455 Q 205 475 225 420");
    pth(p,"M 250 350 Q 225 300 255 270 Q 280 260 280 350 M 300 350 Q 290 270 325 250 Q 350 255 330 360");
    c(p,395,465,5);c(p,420,465,5);pth(p,"M 400 440 q 12 -12 24 0 M 400 435 q 12 14 24 0",1.6);
    pth(p,"M 430 420 l 35 8 -30 12");pth(p,"M 395 430 l -50 -15 M 395 438 l -48 2");
    break;
   case 3: // squirrel and acorn
    e(p,300,405,58,88);c(p,340,500,42);
    pth(p,"M 250 445 Q 140 450 155 570 Q 170 675 270 625 Q 335 590 275 540 Q 230 510 205 560");
    pth(p,"M 330 540 Q 360 600 410 590 L 430 560 L 390 535");
    c(p,325,510,5);pth(p,"M 350 485 l 25 8 -22 12");
    pth(p,"M 285 520 L 280 580 L 315 580 L 330 535");
    pth(p,"M 420 360 Q 450 390 420 430 Q 390 445 390 410 Z M 405 360 Q 420 340 435 360");
    pth(p,"M 110 300 Q 155 340 200 300 M 100 280 Q 150 320 200 280",1.6);
    break;
   case 4: // owl
    e(p,300,430,90,115);pth(p,"M 220 500 L 220 590 L 285 550 M 380 500 L 380 590 L 315 550");
    c(p,265,470,38);c(p,335,470,38);c(p,265,470,7);c(p,335,470,7);
    pth(p,"M 290 420 L 310 390 L 330 420 Z");
    pth(p,"M 245 330 Q 270 285 290 330 M 310 330 Q 335 285 355 330");
    pth(p,"M 265 320 L 250 290 M 335 320 L 350 290 M 270 320 L 280 290 M 330 320 L 320 290",1.6);
    pth(p,"M 205 300 Q 300 270 395 300 M 185 280 Q 300 250 415 280",3);
    break;
   case 5: // deer
    e(p,300,410,105,60);pth(p,"M 370 440 Q 390 500 420 535 L 455 520 L 430 435");
    e(p,440,550,42,52);pth(p,"M 410 580 L 405 635 L 430 610 L 440 580 M 465 580 L 490 635 L 500 610 L 480 560");
    pth(p,"M 235 385 L 220 275 L 250 275 L 265 390 M 315 385 L 330 275 L 355 275 L 350 400");
    pth(p,"M 430 590 Q 400 640 420 665 M 455 590 Q 480 640 470 665");
    pth(p,"M 435 585 Q 400 520 380 500 M 450 585 Q 480 515 500 505");
    pth(p,"M 435 510 L 405 480 L 415 460 L 445 485 M 470 510 L 500 480 L 490 460 L 460 485");
    c(p,455,555,5);c(p,300,430,6);
    break;
   case 6: // hedgehog
    pth(p,"M 175 380 Q 190 520 330 520 Q 440 520 455 410 Q 410 460 390 350 L 365 405 L 340 320 L 315 400 L 285 315 L 270 405 L 235 340 L 230 425 Z");
    e(p,400,390,45,38);c(p,420,405,5);pth(p,"M 445 390 l 22 10 -22 10");
    pth(p,"M 250 365 Q 225 330 200 360 M 275 510 L 270 545 M 390 510 L 400 545");
    pth(p,"M 155 300 q 35 -30 70 0 M 420 280 q 35 -30 70 0",1.6);
    break;
   case 7: // butterfly
    pth(p,"M 300 380 Q 210 590 130 520 Q 90 450 190 405 Q 115 330 190 300 Q 270 300 300 380");
    pth(p,"M 300 380 Q 390 590 470 520 Q 510 450 410 405 Q 485 330 410 300 Q 330 300 300 380");
    e(p,300,420,17,95);pth(p,"M 290 515 Q 250 590 220 575 M 310 515 Q 350 590 380 575");
    pth(p,"M 290 500 Q 250 565 245 600 M 310 500 Q 350 565 355 600");
    c(p,180,430,12);c(p,420,430,12);c(p,205,340,10);c(p,395,340,10);
    pth(p,"M 130 260 Q 160 220 190 260 M 410 260 Q 440 220 470 260",1.7);
    break;
   case 8: // mushrooms and ferns
    pth(p,"M 180 360 L 190 490 Q 225 520 260 490 L 270 360 Z M 340 330 L 355 455 Q 390 485 425 455 L 435 330 Z");
    pth(p,"M 135 490 Q 210 650 300 500 Q 260 450 220 450 Q 175 450 135 490 Z M 300 460 Q 390 600 480 460 Q 440 420 390 420 Q 340 420 300 460 Z");
    [180,220,250,350,390,430].forEach((x,i)=>c(p,x,500+(i%2)*35,7));
    pth(p,"M 100 280 Q 160 360 205 285 M 100 280 Q 145 250 175 300 M 490 270 Q 440 350 400 280 M 490 270 Q 450 240 425 300",2);
    break;
   case 9: // bird and nest
    e(p,300,445,80,58);c(p,365,485,38);pth(p,"M 395 485 L 445 470 L 400 455 Z");
    e(p,285,455,42,32);pth(p,"M 270 445 Q 230 410 205 430");
    c(p,375,495,5);pth(p,"M 235 380 Q 300 345 365 380 M 250 360 Q 300 325 350 360 M 265 345 Q 300 315 335 345",2);
    pth(p,"M 130 320 Q 300 290 470 320 M 160 300 Q 300 270 440 300",2);
    pth(p,"M 160 320 Q 130 360 100 340 M 440 320 Q 470 360 500 340",2);
    break;
   case 10: // forest stream
    pth(p,"M 230 250 Q 350 350 250 450 Q 170 550 300 680 M 360 250 Q 470 360 360 470 Q 300 550 420 680",3);
    pth(p,"M 280 250 Q 390 360 290 460 Q 230 540 350 680",1.6);
    [[130,360,36],[470,360,42],[150,590,30],[455,600,32]].forEach(a=>c(p,a[0],a[1],a[2]));
    pth(p,"M 80 300 L 120 250 L 160 300 M 430 280 L 470 220 L 510 280");
    for(let k=0;k<4;k++)pth(p,"M "+(100+k*95)+" 250 q 20 -45 40 0",1.7);
    break;
   default: // woodland friends
    e(p,250,390,65,45);c(p,315,440,32);pth(p,"M 300 465 L 285 510 L 320 500 L 340 460");
    c(p,420,390,38);e(p,420,330,40,28);pth(p,"M 395 420 L 385 470 M 445 420 L 455 470");
    pth(p,"M 90 260 L 120 480 L 145 260 M 80 320 Q 120 400 160 320 M 440 250 Q 480 460 520 250");
    c(p,160,600,40);c(p,230,640,42);c(p,300,660,40);
  }
 } else {
  switch(n){
   case 0: // whale
    pth(p,"M 105 420 Q 170 570 340 535 Q 430 520 465 430 Q 510 455 535 520 Q 500 540 465 500 Q 430 640 300 635 Q 160 625 105 420 Z");
    pth(p,"M 265 535 Q 220 460 175 475 Q 200 555 265 570 Z");c(p,405,485,7);
    pth(p,"M 280 635 Q 260 700 220 710 M 300 635 Q 320 700 350 710",2);
    pth(p,"M 280 630 Q 260 690 245 700 M 300 630 Q 320 690 335 700",1.5);
    pth(p,"M 300 620 Q 260 680 300 705 Q 340 680 300 620 Z");
    break;
   case 1: // turtle
    e(p,300,430,105,78);c(p,430,450,40);
    pth(p,"M 240 490 Q 180 560 150 510 Q 160 460 230 450 Z M 360 490 Q 420 560 455 510 Q 440 460 370 450 Z");
    pth(p,"M 245 370 Q 185 300 165 350 Q 180 410 250 410 Z M 355 370 Q 415 300 440 350 Q 420 410 350 410 Z");
    c(p,445,460,5);pth(p,"M 265 370 L 300 430 L 335 370 M 230 430 L 300 490 L 370 430 M 300 352 L 300 508");
    break;
   case 2: // dolphin
    pth(p,"M 95 430 Q 185 565 335 500 Q 420 465 450 390 Q 470 440 520 445 Q 490 480 450 470 Q 430 600 335 590 Q 205 590 95 430 Z");
    pth(p,"M 290 500 Q 330 410 380 420 Q 360 490 330 520 Z M 170 475 Q 130 520 120 560 Q 200 535 220 500 Z");
    c(p,405,465,6);pth(p,"M 100 350 q 45 -30 90 0 M 400 300 q 45 -30 90 0",1.7);
    break;
   case 3: // octopus
    pth(p,"M 210 470 Q 180 610 300 625 Q 420 610 390 470 Q 390 350 300 350 Q 210 350 210 470 Z");
    for(let k=0;k<8;k++){let x=155+k*42;pth(p,"M "+x+" 410 Q "+(x-35)+" 300 "+(x+5)+" 245 Q "+(x+45)+" 210 "+(x+25)+" 180",2.5);}
    c(p,270,485,7);c(p,330,485,7);pth(p,"M 280 445 Q 300 430 320 445");
    for(let k=0;k<6;k++)c(p,180+k*48,320,5);
    break;
   case 4: // seahorse
    pth(p,"M 300 260 Q 210 310 260 390 Q 330 460 360 520 Q 390 600 320 625 Q 250 640 250 580 Q 255 540 300 555 Q 330 570 310 590");
    pth(p,"M 300 390 Q 380 350 395 420 Q 360 455 330 445 M 295 380 Q 230 350 220 410 Q 250 445 290 430");
    pth(p,"M 300 260 Q 340 230 360 260 L 335 285 Z");c(p,300,450,6);
    for(let k=0;k<4;k++)pth(p,"M "+(260+k*20)+" "+(340+k*22)+" q -25 -18 -30 8",1.5);
    break;
   case 5: // fish
    pth(p,"M 140 430 Q 230 550 390 440 Q 230 330 140 430 Z M 390 440 L 500 520 L 500 360 Z");
    pth(p,"M 260 360 Q 280 300 330 350 M 270 510 Q 290 570 340 515");
    pth(p,"M 235 365 Q 280 430 235 500 M 285 355 Q 330 430 285 510 M 335 380 Q 375 430 335 490",2);
    c(p,190,440,7);pth(p,"M 105 300 q 35 -35 70 0 M 440 270 q 35 -35 70 0",1.5);
    break;
   case 6: // jellyfish
    pth(p,"M 175 455 Q 170 620 300 620 Q 430 620 425 455 Q 410 330 300 330 Q 190 330 175 455 Z");
    pth(p,"M 200 410 Q 225 365 250 410 M 260 400 Q 285 355 310 400 M 320 400 Q 345 355 370 400 M 380 410 Q 405 365 420 410",2);
    pth(p,"M 210 350 Q 180 270 220 230 M 260 340 Q 245 260 280 220 M 320 340 Q 345 260 325 220 M 370 350 Q 410 270 380 230",2.5);
    c(p,265,470,6);c(p,335,470,6);pth(p,"M 275 430 Q 300 410 325 430");
    break;
   case 7: // crab
    e(p,300,420,95,60);pth(p,"M 220 460 Q 160 540 130 480 Q 120 430 180 420 M 380 460 Q 440 540 470 480 Q 480 430 420 420");
    for(let k=0;k<4;k++){pth(p,"M "+(230+k*18)+" 370 Q "+(190+k*18)+" 300 "+(220+k*18)+" 260",2.4);pth(p,"M "+(370-k*18)+" 370 Q "+(410-k*18)+" 300 "+(380-k*18)+" 260",2.4);}
    ln(p,260,470,260,520);ln(p,340,470,340,520);c(p,265,470,7);c(p,335,470,7);
    break;
   case 8: // starfish
    pth(p,"M 300 620 L 350 490 L 490 490 L 380 405 L 425 270 L 300 350 L 175 270 L 220 405 L 110 490 L 250 490 Z");
    c(p,300,445,12);for(let k=0;k<5;k++)c(p,300+Math.cos(k*1.256)*55,445+Math.sin(k*1.256)*55,6);
    e(p,150,300,25,15);e(p,455,330,30,18);
    break;
   case 9: // penguin
    e(p,300,430,82,130);e(p,300,405,52,92);pth(p,"M 270 560 L 300 600 L 330 560 Z");c(p,275,505,6);c(p,325,505,6);
    pth(p,"M 230 390 Q 150 350 170 280 Q 235 310 260 390 M 370 390 Q 450 350 430 280 Q 365 310 340 390");
    pth(p,"M 260 300 Q 230 250 195 270 M 340 300 Q 370 250 405 270");
    break;
   case 10: // reef
    for(let k=0;k<4;k++){let x=130+k*110;pth(p,"M "+x+" 260 Q "+(x-30)+" 360 "+x+" 450 Q "+(x+35)+" 510 "+(x+20)+" 580",3);pth(p,"M "+x+" 420 L "+(x-45)+" 480 M "+x+" 470 L "+(x+45)+" 520",2.2);}
    pth(p,"M 100 260 Q 300 320 500 260");
    for(let k=0;k<3;k++){let x=210+k*100;e(p,x,570,35,18);pth(p,"M "+(x+25)+" 570 L "+(x+60)+" 590 L "+(x+60)+" 550 Z");c(p,x-10,575,4);}
    break;
   default: // ocean friends
    e(p,260,420,95,45);pth(p,"M 350 420 L 420 470 L 410 385 Z");c(p,330,435,5);
    e(p,430,330,55,38);c(p,490,350,22);pth(p,"M 395 355 L 365 390 L 405 385");
    pth(p,"M 110 280 Q 300 340 500 280 M 110 240 Q 300 300 500 240",2);
    c(p,150,590,20);c(p,200,650,14);c(p,450,600,18);
  }
 }
}
async function make(book){
 const pdf=await PDFDocument.create(),regular=await pdf.embedFont(StandardFonts.Helvetica),bold=await pdf.embedFont(StandardFonts.HelveticaBold);
 let p=pdf.addPage([W,H]);p.drawRectangle({x:0,y:0,width:W,height:H,color:rgb(.95,.98,.94)});p.drawRectangle({x:22,y:22,width:W-44,height:H-44,borderColor:rgb(.1,.3,.2),borderWidth:5});c(p,300,570,110);c(p,180,650,45);c(p,430,650,45);t(p,book.title,55,350,book.language==="es"?29:36,bold,rgb(.08,.28,.17));t(p,book.language==="es"?"Libro para colorear · 4–8 años":"A Coloring Book · Ages 4–8",95,300,16,bold,rgb(.1,.3,.2));t(p,"12 original coloring scenes",165,95,14,bold,rgb(.1,.3,.2));
 p=pdf.addPage([W,H]);t(p,book.welcomeTitle,55,700,25,bold);t(p,book.welcome,55,620,17,regular);t(p,book.language==="es"?"¡Que empiece la aventura!":"Let the adventure begin!",55,470,18,bold);
 for(let i=0;i<book.scenes.length;i++){p=pdf.addPage([W,H]);scene(p,i,book.language==="en");pdf.addPage([W,H]);}
 p=pdf.addPage([W,H]);t(p,book.back,65,430,20,bold);t(p,book.title,65,385,18,bold);pdf.setTitle(book.title);pdf.setAuthor("KidsBooks");pdf.setSubject("Original children's coloring book");
 fs.writeFileSync(path.join(ROOT,"public/books",book.slug+".pdf"),await pdf.save());console.log("Generated "+book.slug+".pdf: "+pdf.getPageCount()+" A4 pages");
}
fs.mkdirSync(path.join(ROOT,"public/books"),{recursive:true});for(const b of books)await make(b);function poly(p,points,w=2.2){for(let i=0;i<points.length-1;i++)ln(p,points[i][0],points[i][1],points[i+1][0],points[i+1][1],w);}
function scene(p,n,o){
 const x=297,y=430;
 if(!o){
  switch(n){
   case 0: // oak tree
    ln(p,270,250,250,520,9);ln(p,330,250,350,520,9);ln(p,250,520,210,560,5);ln(p,350,520,390,560,5);
    [[220,570,55],[290,625,68],[365,575,58],[255,675,42],[345,680,45]].forEach(a=>e(p,a[0],a[1],a[2],a[2]*.85));
    ln(p,285,430,210,500,5);ln(p,315,430,390,500,5);c(p,190,310,14);c(p,405,335,14);ln(p,190,296,190,280);ln(p,405,321,405,305);
    for(let k=0;k<5;k++)ln(p,225+k*30,520,240+k*30,545,1.6);break;
   case 1: // fox
    e(p,300,420,105,58);e(p,395,470,52,48);e(p,180,455,45,35);e(p,145,460,25,22);
    poly(p,[[360,500],[370,555],[405,585],[445,555],[425,500]]);
    poly(p,[[365,490],[380,560],[410,580],[435,555],[425,490]]);
    poly(p,[[365,500],[390,540],[420,555],[445,535]],2.5);
    poly(p,[[255,385],[245,300],[275,350],[300,390]]);poly(p,[[405,505],[420,575],[450,540],[445,490]]);
    ln(p,260,390,250,310);ln(p,310,390,300,310);ln(p,260,390,300,390);
    ln(p,260,385,250,520,5);ln(p,320,385,325,520,5);ln(p,380,400,370,520,5);ln(p,420,410,435,520,5);
    c(p,390,480,5);c(p,420,480,5);ln(p,435,455,455,465);break;
   case 2: // rabbit
    e(p,290,395,90,62);c(p,385,455,46);e(p,205,365,26,25);e(p,220,380,20,22);
    e(p,370,565,18,95);e(p,420,560,17,100);e(p,350,355,35,20);
    c(p,375,465,5);c(p,400,465,5);ln(p,385,440,395,435);ln(p,395,435,405,440);
    ln(p,420,450,470,440);ln(p,420,440,470,430);ln(p,420,460,470,455);
    ln(p,245,360,230,320);ln(p,230,320,215,310);ln(p,330,360,345,320);ln(p,345,320,360,310);
    break;
   case 3: // squirrel
    e(p,300,410,55,88);c(p,340,500,40);e(p,210,520,70,95);e(p,175,575,42,52);e(p,225,615,30,35);
    e(p,420,360,34,45);c(p,325,510,5);ln(p,350,480,375,490);ln(p,285,480,260,535);
    ln(p,280,350,265,300,5);ln(p,315,350,330,300,5);ln(p,285,300,330,300,5);
    e(p,440,350,18,30);ln(p,420,390,445,405);ln(p,440,405,460,395);
    break;
   case 4: // owl
    e(p,300,430,88,112);e(p,260,470,37,37);e(p,340,470,37,37);c(p,260,470,7);c(p,340,470,7);
    e(p,220,415,32,70);e(p,380,415,32,70);
    poly(p,[[285,420],[300,390],[315,420],[285,420]]);
    ln(p,220,320,380,320,6);ln(p,250,320,240,285);ln(p,350,320,360,285);
    ln(p,270,535,250,565,3);ln(p,330,535,350,565,3);
    for(let k=0;k<4;k++){ln(p,255+k*28,360,265+k*28,380,1.5);}break;
   case 5: // deer
    e(p,290,420,105,58);e(p,420,520,38,55);e(p,445,555,42,48);e(p,470,510,18,25);
    ln(p,220,390,205,270,6);ln(p,260,390,250,270,6);ln(p,335,390,350,270,6);ln(p,370,390,390,270,6);
    ln(p,425,585,400,650,3);ln(p,445,590,455,655,3);ln(p,465,590,490,650,3);
    poly(p,[[430,595],[400,550],[385,520],[390,490]]);poly(p,[[450,595],[475,550],[495,520],[500,490]]);
    ln(p,400,490,380,465);ln(p,400,490,415,460);ln(p,495,490,515,465);ln(p,495,490,480,460);
    c(p,450,555,5);c(p,465,555,5);break;
   case 6: // hedgehog
    e(p,300,400,130,75);c(p,415,400,40);
    for(let k=0;k<9;k++){let xx=195+k*25;ln(p,xx,450,xx-15,525,3);ln(p,xx,450,xx+5,520,3);}
    c(p,425,410,5);ln(p,450,390,470,400,3);ln(p,275,345,270,300,4);ln(p,340,345,350,300,4);
    e(p,170,330,35,22);ln(p,170,330,145,350,2);break;
   case 7: // butterfly
    e(p,205,465,72,90);e(p,390,465,72,90);e(p,225,350,48,55);e(p,370,350,48,55);
    ln(p,300,350,300,535,7);ln(p,300,535,275,590,2);ln(p,300,535,325,590,2);
    c(p,180,465,12);c(p,420,465,12);c(p,220,350,9);c(p,380,350,9);
    ln(p,275,500,235,555,2);ln(p,325,500,365,555,2);break;
   case 8: // mushrooms and fern
    e(p,215,500,58,32);e(p,385,465,68,36);e(p,300,580,90,42);
    ln(p,180,500,180,365,18);ln(p,250,500,250,365,18);ln(p,340,465,340,330,18);ln(p,430,465,430,330,18);
    [180,220,250,350,390,430].forEach((xx,i)=>c(p,xx,500+(i%2)*30,7));
    ln(p,100,300,160,360,3);ln(p,160,360,185,310,3);ln(p,160,360,120,380,3);ln(p,490,290,440,350,3);ln(p,440,350,415,300,3);ln(p,440,350,480,375,3);
    break;
   case 9: // bird and nest
    e(p,300,445,75,55);c(p,365,485,36);e(p,285,450,38,28);
    poly(p,[[395,485],[440,470],[400,455],[395,485]]);
    c(p,375,495,5);ln(p,240,390,360,390,3);ln(p,250,375,350,375,3);ln(p,260,360,340,360,3);
    ln(p,130,320,470,320,5);ln(p,160,320,135,280,3);ln(p,440,320,465,280,3);
    break;
   case 10: // stream
    poly(p,[[230,250],[270,340],[250,420],[300,500],[270,600],[320,700]],4);
    poly(p,[[360,250],[390,340],[370,420],[420,500],[390,600],[440,700]],4);
    [[130,360,36],[470,360,42],[150,590,30],[455,600,32]].forEach(a=>c(p,a[0],a[1],a[2]));
    for(let k=0;k<4;k++){let xx=100+k*95;ln(p,xx,250,xx+20,320,3);ln(p,xx+20,320,xx+40,250,3);}break;
   default: // woodland friends
    e(p,250,390,65,45);c(p,315,440,32);e(p,420,390,38,28);c(p,420,330,32);
    ln(p,300,430,285,490,4);ln(p,330,430,345,490,4);ln(p,405,360,390,410,4);ln(p,435,360,450,410,4);
    c(p,160,600,40);c(p,230,640,42);c(p,300,660,40);ln(p,150,560,130,480,5);ln(p,150,560,180,480,5);
  }
 } else {
  switch(n){
   case 0: // whale
    e(p,295,450,160,90);e(p,160,420,40,28);poly(p,[[420,450],[520,510],[500,430],[520,350],[420,410]],4);
    e(p,260,370,42,20);c(p,405,475,7);ln(p,300,540,280,590,3);ln(p,300,590,330,620,3);ln(p,330,620,350,590,3);
    ln(p,240,350,260,300,3);ln(p,260,300,280,350,3);break;
   case 1: // turtle
    e(p,300,430,110,78);c(p,430,450,40);e(p,210,520,38,25);e(p,390,520,38,25);e(p,210,340,38,25);e(p,390,340,38,25);
    c(p,445,460,5);ln(p,240,430,300,500,3);ln(p,300,500,360,430,3);ln(p,360,430,300,360,3);ln(p,300,360,240,430,3);ln(p,300,360,300,500,3);break;
   case 2: // dolphin
    e(p,290,440,145,58);c(p,410,455,6);poly(p,[[300,480],[340,570],[380,490]],4);poly(p,[[160,440],[100,500],[120,410]],4);poly(p,[[420,440],[510,500],[495,410]],4);
    ln(p,120,320,190,320,2);ln(p,390,300,470,300,2);break;
   case 3: // octopus
    e(p,300,510,95,80);c(p,270,520,7);c(p,330,520,7);
    for(let k=0;k<8;k++){let xx=170+k*38;ln(p,xx,440,xx-25,360,3);ln(p,xx-25,360,xx+5,300,3);ln(p,xx+5,300,xx-10,250,3);}
    for(let k=0;k<5;k++)c(p,190+k*48,365,5);break;
   case 4: // seahorse
    e(p,300,430,45,105);c(p,300,555,34);e(p,350,440,38,28);
    poly(p,[[300,590],[280,630],[300,655],[330,640]],3);c(p,310,560,5);
    for(let k=0;k<4;k++)ln(p,265+k*18,430+k*25,235+k*18,445+k*25,2);
    break;
   case 5: // fish
    e(p,290,430,115,68);poly(p,[[400,430],[500,510],[500,350],[400,430]],3);
    poly(p,[[270,490],[310,560],[350,490]],3);poly(p,[[270,370],[310,300],[350,370]],3);
    ln(p,235,375,235,485,3);ln(p,285,365,285,495,3);ln(p,335,375,335,485,3);c(p,210,450,7);break;
   case 6: // jellyfish
    e(p,300,500,110,75);c(p,265,515,6);c(p,335,515,6);ln(p,275,480,325,480,2);
    for(let k=0;k<5;k++){let xx=205+k*45;ln(p,xx,430,xx-15,350,3);ln(p,xx-15,350,xx+10,280,3);}c(p,160,620,15);c(p,440,640,20);break;
   case 7: // crab
    e(p,300,420,95,60);c(p,245,490,18);c(p,355,490,18);ln(p,245,505,230,555,3);ln(p,355,505,370,555,3);
    for(let k=0;k<4;k++){ln(p,230+k*25,380,190+k*25,310,3);ln(p,370-k*25,380,410-k*25,310,3);}
    e(p,160,470,42,28);e(p,440,470,42,28);break;
   case 8: // starfish
    poly(p,[[300,620],[350,490],[490,490],[380,405],[425,270],[300,350],[175,270],[220,405],[110,490],[250,490],[300,620]],3);
    c(p,300,445,12);for(let k=0;k<5;k++)c(p,300+Math.cos(k*1.256)*55,445+Math.sin(k*1.256)*55,6);
    e(p,150,300,25,15);e(p,455,330,30,18);break;
   case 9: // penguin
    e(p,300,430,82,130);e(p,300,405,52,92);poly(p,[[270,560],[300,600],[330,560]],3);
    c(p,275,505,6);c(p,325,505,6);e(p,210,390,22,75);e(p,390,390,22,75);
    ln(p,260,300,240,270,3);ln(p,340,300,360,270,3);break;
   case 10: // reef
    for(let k=0;k<4;k++){let xx=130+k*110;ln(p,xx,260,xx,450,4);ln(p,xx,370,xx-45,480,3);ln(p,xx,410,xx+45,520,3);ln(p,xx,450,xx-30,560,3);}
    for(let k=0;k<3;k++){let xx=210+k*100;e(p,xx,570,35,18);poly(p,[[xx+25,570],[xx+60,590],[xx+60,550],[xx+25,570]],2);c(p,xx-10,575,4);}break;
   default: // ocean friends
    e(p,240,430,95,45);poly(p,[[330,430],[400,480],[390,390],[330,430]],3);c(p,315,440,5);
    e(p,430,330,55,38);c(p,490,350,22);poly(p,[[395,355],[365,390],[405,385]],2);
    ln(p,110,280,500,280,2);ln(p,110,240,500,240,2);c(p,150,590,20);c(p,200,650,14);c(p,450,600,18);
  }
 }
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
