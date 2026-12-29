"use strict";
/* Gerador de PDF A4 com texto real (Helvetica, WinAnsi), sem bibliotecas. */
const PDF=(()=>{
const W=595,H=842,M=50;
const CP={"€":128,"…":133,"‘":145,"’":146,"“":147,"”":148,"•":149,"–":150,"—":151};
const SUB={"→":"->","−":"-","√":"raiz de ","π":"pi","Δ":"delta ","≠":"!=","≤":"<=","≥":">=","⁴":"^4","₂":"2","₃":"3"};
const bytes=s=>{let o="";for(const c of String(s).replace(/[→−√πΔ≠≤≥⁴₂₃]/g,c=>SUB[c])){const n=c.codePointAt(0);const b=CP[c]??(n<256?n:63);
 o+=b===40||b===41||b===92?"\\"+String.fromCharCode(b):String.fromCharCode(b)}return o};
let ctx;
const width=(t,size,bold)=>{if(typeof document!=="undefined"){ctx=ctx||document.createElement("canvas").getContext("2d");ctx.font=(bold?"bold ":"")+size+"px Helvetica,Arial,sans-serif";return ctx.measureText(t).width}return t.length*size*(bold?.56:.52)};
function doc(eco){
 const pages=[];let c,y;
 const col=eco?"0 0 0":"0.18 0.27 0.40";
 const api={
  W,H,M,get y(){return y},set y(v){y=v},
  page(){c=[];pages.push(c);y=H-M;if(!eco)c.push(`0.66 0.53 0.25 RG 1.5 w ${M} ${H-32} m ${W-M} ${H-32} l S`);return api},
  text(t,x,yy,size=11,bold=false,color="0 0 0"){c.push(`BT /F${bold?2:1} ${size} Tf ${color} rg ${x} ${yy} Td (${bytes(t)}) Tj ET`)},
  line(x1,y1,x2,y2,g=.7){c.push(`${g} G 0.6 w ${x1} ${y1} m ${x2} ${y2} l S`)},
  rect(x,yy,w,h){c.push(`0.55 G 0.7 w ${x} ${yy} ${w} ${h} re S`)},
  need(h){if(y-h<M)api.page()},
  wrap(t,w,size,bold){const out=[];let l="";for(const p of String(t).split(/\s+/)){const n=l?l+" "+p:p;if(width(n,size,bold)>w&&l){out.push(l);l=p}else l=n}out.push(l);return out},
  p(t,{size=11,bold=false,indent=0,gap=5,color="0 0 0"}={}){for(const l of api.wrap(t,W-2*M-indent,size,bold)){api.need(size*1.45);y-=size*1.45;api.text(l,M+indent,y,size,bold,color)}y-=gap},
  h(t,size=15){api.need(size*3);y-=4;api.p(t,{size,bold:true,color:col,gap:6})},
  blank(n){for(let i=0;i<n;i++){api.need(24);y-=24;api.line(M,y,W-M,y)}y-=6},
  blob(){
   const objs=["<< /Type /Catalog /Pages 2 0 R >>",null,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
   const kids=[];
   pages.forEach((pg,i)=>{const s=pg.join("\n")+`\nBT /F1 8 Tf 0.4 g ${W/2-40} 28 Td (${bytes("ENEM Academy — "+(i+1)+"/"+pages.length)}) Tj ET`;
    const n=objs.length+1;kids.push(n+" 0 R");
    objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${n+1} 0 R >>`,`<< /Length ${s.length} >>\nstream\n${s}\nendstream`)});
   objs[1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(" ")}] >>`;
   let out="%PDF-1.4\n";const off=[];
   objs.forEach((o,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});
   const x=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
   return new Blob([Uint8Array.from(out,ch=>ch.charCodeAt(0))],{type:"application/pdf"})}
 };
 return api.page();
}
return {doc};
})();
