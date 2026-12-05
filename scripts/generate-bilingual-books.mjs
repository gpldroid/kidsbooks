// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, PDFName, StandardFonts, rgb } from "pdf-lib";
import matter from "gray-matter";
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
function poly(p,points,w=2.2){for(let i=0;i<points.length-1;i++)ln(p,points[i][0],points[i][1],points[i+1][0],points[i+1][1],w);}
function drawColoringPageFrame(p){
 p.drawRectangle({x:42,y:22,width:W-84,height:H-44,borderColor:BLACK,borderWidth:1.6});
 [[120,720],[475,720],[120,170],[475,170]].forEach(a=>{ln(p,a[0]-9,a[1],a[0]+9,a[1],1.5);ln(p,a[0],a[1]-9,a[0],a[1]+9,1.5);});
 ln(p,130,105,465,105,1.4);
}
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
 for(let i=0;i<book.scenes.length;i++){p=pdf.addPage([W,H]);drawColoringPageFrame(p);scene(p,i,book.language==="en");pdf.addPage([W,H]);}
 p=pdf.addPage([W,H]);t(p,book.back,65,430,20,bold);t(p,book.title,65,385,18,bold);pdf.setTitle(book.title,{showInWindowTitleBar:true});pdf.setLanguage(book.language==="es"?"es-ES":"en-US");pdf.setAuthor("KidsBooks");pdf.setSubject("Original children's coloring book");
 fs.writeFileSync(path.join(ROOT,"public/books",book.slug+".pdf"),await pdf.save());console.log("Generated "+book.slug+".pdf: "+pdf.getPageCount()+" A4 pages");
}
fs.mkdirSync(path.join(ROOT,"public/books"),{recursive:true});for(const b of books)await make(b);
// Normalize document title and primary language across every published book PDF.
// This preserves page content while making legacy catalogue PDFs consistent.
const contentDir=path.join(ROOT,"src/content/books");
for(const file of fs.readdirSync(contentDir).filter(name=>name.endsWith(".md"))){
 const {data}=matter(fs.readFileSync(path.join(contentDir,file),"utf8"));
 if(typeof data.pdf!=="string") continue;
 const pdfPath=path.join(ROOT,"public",data.pdf.replace(/^\//,""));
 if(!fs.existsSync(pdfPath)) continue;
 const document=await PDFDocument.load(fs.readFileSync(pdfPath));
 const title=typeof data.title==="string"?data.title:"KidsBooks";
 const language=data.language==="en"?"en-US":"es-ES";
 const langEntry=document.catalog.get(PDFName.of("Lang"));
 const currentLanguage=langEntry&&typeof langEntry.decodeText==="function"?langEntry.decodeText():"";
 let changed=false;
 if(document.getTitle()!==title){document.setTitle(title,{showInWindowTitleBar:true});changed=true;}
 if(currentLanguage!==language){document.setLanguage(language);changed=true;}
 if(changed){
  fs.writeFileSync(pdfPath,await document.save());
  console.log("Updated PDF metadata: "+path.basename(pdfPath)+" ("+language+")");
 }
}
