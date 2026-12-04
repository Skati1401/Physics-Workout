/* ================= IA TAB: exports (Excel, Word, printable table) =================
   Libraries, loaded only when a button is pressed: docx 9.5.1 (vendor/docx-9.5.1.iife.js)
   and ExcelJS 4.4.0 (vendor/exceljs-4.4.0.bare.min.js). Both are vendored in the repo. */
const IA_LIBS={};
function iaLoad(src,global){
  if(window[global])return Promise.resolve(window[global]);
  if(IA_LIBS[src])return IA_LIBS[src];
  return IA_LIBS[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>window[global]?res(window[global]):rej(new Error(global+' did not load'));s.onerror=()=>{delete IA_LIBS[src];rej(new Error('Could not load '+src));};document.head.appendChild(s);});
}
function iaSave(blob,name){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},1500);}
function iaMsg(t){const f=$('.ia-progress',IA.root);if(f){f.dataset.msg=t;f.textContent=t;setTimeout(()=>{if(f.dataset.msg===t){delete f.dataset.msg;iaRefresh();}},4000);}}
const iaPlainX=t=>iaPlain(t).replace(/<[^>]+>/g,'').replace(/\{G\}/g,String(IA_MODEL.accepted.g));

/* ---------- Excel ---------- */
async function iaDownloadXlsx(){
  try{
    iaMsg('Preparing the Excel file…');
    const X=await iaLoad('vendor/exceljs-4.4.0.bare.min.js','ExcelJS');
    const {n,rows}=iaRaw(),ut=iaTheory(),ul=iaN(iaGet('u.l','v'));
    const nt=Math.max(3,rows.reduce((a,r)=>Math.max(a,r.ts.length),0));
    const wb=new X.Workbook(),ws=wb.addWorksheet('Raw data');
    ws.getCell('A1').value='Simple pendulum: raw data and your working';ws.getCell('A1').font={bold:true,size:14};
    ws.getCell('A2').value='Number of oscillations timed, n';ws.getCell('D2').value=isFinite(n)?n:null;
    const head=['l / m'+(isFinite(ul)?' (± '+iaFmt(ul,2)+')':'')];
    for(let j=0;j<nt;j++)head.push('t'+(j+1)+' / s (± '+iaFmt(ut,2)+')');
    const calc=['Mean time t̄ / s','Uncertainty in t̄ / s','Period T / s','Uncertainty in T / s','T² / s²','Uncertainty in T² / s²'];
    const hr=ws.getRow(4);head.concat(calc).forEach((h,i)=>{const c=hr.getCell(i+1);c.value=h;c.font={bold:true};c.alignment={wrapText:true,vertical:'middle',horizontal:'center'};c.border={bottom:{style:'thin'}};if(i>=head.length)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFE8E8E8'}};});
    hr.height=48;
    rows.forEach((r,k)=>{const row=ws.getRow(5+k);row.getCell(1).value=r.l;r.ts.forEach((t,j)=>{row.getCell(2+j).value=t;});
      for(let j=0;j<calc.length;j++)row.getCell(head.length+1+j).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF2F2F2'}};});
    ws.columns.forEach((c,i)=>{c.width=i<head.length?15:19;});
    ws.getCell('A'+(rows.length+7)).value='The shaded columns are empty: type your own formulas. Then plot T² against l with error bars (see step 6 of the IA tab).';
    ws.getCell('A'+(rows.length+7)).font={italic:true};
    const buf=await wb.xlsx.writeBuffer();
    iaSave(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'Pendulum raw data.xlsx');
    iaMsg('Excel file downloaded.');
  }catch(e){console.error(e);iaMsg('Could not make the Excel file: '+e.message);}
}

/* ---------- printable raw data table ---------- */
function iaPrintTable(){
  let box=$('#ia-print');if(box)box.remove();
  const ut=iaTheory(),ul=iaN(iaGet('u.l','v'));
  box=document.createElement('div');box.id='ia-print';
  let h='<h1>Simple pendulum: raw data</h1><p>Number of oscillations timed each time, n = ______</p><table><thead><tr><th>Length l / m'+(isFinite(ul)?' (± '+iaFmt(ul,2)+')':'')+'</th>';
  for(let j=1;j<=5;j++)h+='<th>t'+j+' / s (± '+iaFmt(ut,2)+')'+(j>3?'<br>optional':'')+'</th>';
  h+='</tr></thead><tbody>';
  for(let i=0;i<Math.max(8,IA.S.nrows);i++)h+='<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>';
  box.innerHTML=h+'</tbody></table>';
  document.body.appendChild(box);document.body.classList.add('ia-printing');
  const done=()=>{document.body.classList.remove('ia-printing');box.remove();window.removeEventListener('afterprint',done);};
  window.addEventListener('afterprint',done);
  setTimeout(()=>window.print(),50);
}

/* ---------- Word ---------- */
function iaSvgPng(svg,w,h){
  return new Promise((res,rej)=>{
    if(!/xmlns=/.test(svg))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
    const img=new Image(),u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    img.onload=()=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
      c.toBlob(b=>b.arrayBuffer().then(a=>res(new Uint8Array(a))),'image/png');};
    img.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Could not draw the diagram'));};
    img.src=u;
  });
}
function iaAns(id,sep){
  const d=IA.QI[id];if(!d)return '';
  return d.fields.map(f=>{const v=iaGet(id,f.k);if(!v)return '';if(f.t==='sel'){const o=(f.opts||[]).find(o=>o[0]===v);return o?o[1]:v;}return String(v).trim();}).filter(Boolean).join(sep||' ');
}
async function iaDownloadDocx(){
  try{
    iaMsg('Preparing the Word report…');
    const D=await iaLoad('vendor/docx-9.5.1.iife.js','docx');
    const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ImageRun,Footer,PageNumber,AlignmentType,ShadingType,BorderStyle}=D;
    const FONT='Arial',SZ=24;
    const run=(t,o)=>new TextRun(Object.assign({text:t,font:FONT,size:SZ},o||{}));
    const para=(t,o)=>new Paragraph(Object.assign({children:[run(t,o&&o.run)],spacing:{after:120,line:276}},o&&o.p));
    const head=t=>new Paragraph({children:[run(t,{bold:true,size:28})],spacing:{before:320,after:140},keepNext:true});
    const sub=t=>new Paragraph({children:[run(t,{bold:true})],spacing:{before:160,after:80},keepNext:true});
    const cap=t=>new Paragraph({children:[run(t,{italics:true,size:22})],spacing:{before:60,after:200}});
    const bord={style:BorderStyle.SINGLE,size:4,color:'888888'},B={top:bord,bottom:bord,left:bord,right:bord};
    const cell=(t,o)=>new TableCell({borders:B,margins:{top:60,bottom:60,left:90,right:90},width:{size:o&&o.w||1500,type:WidthType.DXA},shading:o&&o.fill?{type:ShadingType.CLEAR,fill:o.fill,color:'auto'}:undefined,
      children:String(t).split('\n').map(x=>new Paragraph({children:[run(x,{size:20,bold:!!(o&&o.b)})]}))});
    const table=(head,rows,widths)=>{const tot=9000,w=widths||head.map(()=>Math.floor(tot/head.length));
      return new Table({width:{size:w.reduce((a,b)=>a+b,0),type:WidthType.DXA},columnWidths:w,
        rows:[new TableRow({tableHeader:true,children:head.map((h,i)=>cell(h,{w:w[i],b:true,fill:'E8E8E8'}))})].concat(rows.map(r=>new TableRow({cantSplit:true,children:r.map((c,i)=>cell(c,{w:w[i]}))})))});};
    const ck=sec=>{
      const items=IA_CK[sec],kids=[new Paragraph({children:[run('Checklist: '+iaSecName(sec),{bold:true,size:20})],spacing:{before:160,after:60},shading:{type:ShadingType.CLEAR,fill:'EDEDED',color:'auto'}})];
      if(IA_DRAFT)kids.push(new Paragraph({children:[run('DRAFT checklist, to be replaced by the teacher.',{italics:true,size:18})],shading:{type:ShadingType.CLEAR,fill:'EDEDED',color:'auto'}}));
      items.forEach(([c,t])=>kids.push(new Paragraph({children:[run((iaItemDone(sec,c)?'☑ ':'☐ ')+iaPlainX(t),{size:20})],spacing:{after:40},shading:{type:ShadingType.CLEAR,fill:'EDEDED',color:'auto'}})));
      return kids;};
    const P=iaProc(),R=P.rows.length&&iaIsOk('an.max')&&iaIsOk('an.min')&&iaIsOk('an.fit')?iaRes():null;
    const out=[];
    const png=await iaSvgPng(iaDiagram(),560,400);

    // title page
    out.push(new Paragraph({children:[run('Physics IA: '+IA_MODEL.title,{bold:true,size:40})],spacing:{before:2400,after:300}}));
    out.push(para('Research question: '+iaPlainX(IA_MODEL.rq)));
    out.push(para('Candidate code: __________'));
    out.push(para('Word count: __________'));
    out.push(new Paragraph({children:[run('',{})],pageBreakBefore:true}));

    // 1 background
    out.push(head('1. Background'));
    ['b.sym','b.cond','b.rearr','b.grad','b.int','b.why'].forEach(id=>{const t=iaAns(id);if(t&&iaIsOk(id))out.push(para(t));});
    ck('bg').forEach(x=>out.push(x));

    // 2 variables and uncertainty
    out.push(head('2. Variables and uncertainty'));
    const vr=[['v.iv','Independent'],['v.dv','Dependent'],['v.c1','Control'],['v.c2','Control'],['v.c3','Control']].map(([id,t])=>[t,iaGet(id,'name')||'',iaGet(id,'how')||'',iaGet(id,'why')||'—']);
    out.push(cap('Table 1: Variables'));
    out.push(table(['Type','Variable and unit','How it is changed, measured or controlled','Why it is controlled'],vr,[1300,2200,3300,2200]));
    out.push(sub('Uncertainty in the measurements'));
    ['u.l','u.t','u.react','u.use'].forEach(id=>{const t=iaAns(id);if(t)out.push(para(t));});
    ck('var').forEach(x=>out.push(x));

    // 3 method and diagram
    out.push(head('3. Method and diagram'));
    out.push(para('Apparatus: '+IA_MODEL.apparatus.map(iaPlain).join('; ')+'.'));
    IA_MODEL.steps.forEach((s,i)=>out.push(para((i+1)+'. '+iaPlainX(s.text),{p:{indent:{left:360}}})));
    out.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:160},children:[new ImageRun({type:'png',data:png,transformation:{width:420,height:300},altText:{title:'Diagram',description:'Diagram of the simple pendulum apparatus',name:'Figure 1'}})]}));
    out.push(cap(iaAns('m.fig')||'Figure 1: (write your caption)'));
    ck('meth').forEach(x=>out.push(x));

    // 4 raw and processed data
    out.push(head('4. Raw and processed data'));
    const nt=Math.max(3,P.rows.reduce((a,r)=>Math.max(a,r.ts.length),0)),ut=iaTheory(),ul=iaN(iaGet('u.l','v'));
    out.push(cap('Table 2: Raw data (n = '+(isFinite(P.n)?P.n:'?')+' oscillations timed each time)'));
    const rh=['l / m'+(isFinite(ul)?' (± '+iaFmt(ul,2)+')':'')];for(let j=1;j<=nt;j++)rh.push('t'+j+' / s (± '+iaFmt(ut,2)+')');
    out.push(table(rh,P.rows.map(r=>[r.ls].concat(Array.from({length:nt},(_,j)=>r.tss[j]||''))),[1500].concat(Array(nt).fill(Math.floor(7500/nt)))));
    const an=iaAns('d.anom');if(an)out.push(para(an,{p:{spacing:{before:120,after:120}}}));
    out.push(cap('Table 3: Processed data'));
    out.push(table(['l / m','Mean t / s','T / s','T² / s²','Uncertainty in T² / s² (±)'],P.rows.map(r=>[r.ls,iaFmt(r.tbar,4),iaFmt(r.T,4),iaFmt(r.T2,4),iaIsOk('p.tab')?(iaGet('p.tab','u'+P.rows.indexOf(r))||''):''])));
    out.push(sub('Sample calculation (shortest length)'));
    ['p.mean','p.half','p.which','p.ut','p.T','p.uT','p.pct','p.T2','p.uT2'].forEach(id=>{const d=IA.QI[id],v=iaGet(id,'v');if(d&&v&&iaIsOk(id))out.push(para(iaPlainX(d.prompt).replace(/\s*\?$/,'')+': '+v));});
    ck('data').forEach(x=>out.push(x));

    // 5 graph
    out.push(head('5. Graph'));
    out.push(new Table({width:{size:9000,type:WidthType.DXA},columnWidths:[9000],rows:[new TableRow({height:{value:5600,rule:'atLeast'},children:[new TableCell({borders:B,width:{size:9000,type:WidthType.DXA},children:[new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:2200},children:[run('Paste your graph here (made in Excel).',{italics:true,color:'777777'})]}),new Paragraph({alignment:AlignmentType.CENTER,children:[run('Show error bars, the best-fit line, and the max and min lines.',{italics:true,color:'777777',size:20})]})]})]})]}));
    out.push(cap(iaAns('g.title')||'Figure 2: (write your title)'));
    const ax=[iaAns('g.xlab'),iaAns('g.ylab')].filter(Boolean);if(ax.length)out.push(para('Axes: x: '+(iaAns('g.xlab')||'?')+'; y: '+(iaAns('g.ylab')||'?')+'.'));
    ck('graph').forEach(x=>out.push(x));

    // 6 analysis
    out.push(head('6. Analysis'));
    if(R){
      out.push(cap('Table 4: Gradient and intercept of the lines'));
      out.push(table(['Line','Gradient / s² m⁻¹','Intercept / s²'],[['Best fit',iaFmt(R.m,4),iaFmt(R.c,4)],['Max',iaFmt(R.mx,4),iaFmt(R.cx,4)],['Min',iaFmt(R.mn,4),iaFmt(R.cn,4)]]));
      out.push(para('Uncertainty in the gradient = (max − min)/2 = '+(iaGet('an.dm','v')||'?')+' s² m⁻¹. Uncertainty in the intercept = |max − min|/2 = '+(iaGet('an.dc','v')||'?')+' s².',{p:{spacing:{before:120,after:120}}}));
      const rep=iaGet('an.rep','g');if(rep)out.push(para('Gradient = '+rep+'; intercept = '+(iaGet('an.rep','c')||'?')+'.'));
      const tm=iaAns('an.terms');if(tm)out.push(para(tm));
      out.push(para('g = 4π²/gradient = '+iaFmt(R.g,4)+' ± '+iaFmt(R.dg,2)+' m s⁻²'));
    }else out.push(para('(Complete step 7 of the IA tab to fill this in.)',{run:{italics:true}}));
    ck('an').forEach(x=>out.push(x));

    // 7 conclusion
    out.push(head('7. Conclusion'));
    const cc=['c.g','c.cmp','c.int','c.strength','c.meaning'].filter(iaIsOk).map(id=>iaGet(id,'a').trim()).join(' ');
    out.push(para(cc||'(Complete step 8 of the IA tab to fill this in.)',cc?undefined:{run:{italics:true}}));
    ck('cc').forEach(x=>out.push(x));

    // 8 evaluation
    out.push(head('8. Evaluation'));
    const er=['v.e1','v.e2','v.e3'].filter(iaIsOk).map(id=>{const s=IA_SRC.find(x=>x.id===iaGet(id,'src'));return [(s?s.label:'')+'\n(step '+iaGet(id,'step')+')',iaGet(id,'type')==='R'?'Random':'Systematic',iaGet(id,'effect'),iaGet(id,'improve')];});
    out.push(cap('Table 5: Sources of error and improvements'));
    out.push(table(['Source of error','Random or systematic','Effect on result','Improvement'],er.length?er:[['','','','']],[2000,1400,3000,2600]));
    ['e.scatter','e.int'].filter(iaIsOk).forEach(id=>out.push(para(iaAns(id,' '),{p:{spacing:{before:120,after:120}}})));
    ck('ev').forEach(x=>out.push(x));

    const doc=new Document({creator:'',title:'Physics IA: '+IA_MODEL.title,styles:{default:{document:{run:{font:FONT,size:SZ}}}},
      sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1134,right:1134}}},
        footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font:FONT,size:20})]})]})},
        children:out}]});
    const blob=await Packer.toBlob(doc);
    iaSave(blob,'Pendulum IA report.docx');
    iaMsg('Word report downloaded.');
  }catch(e){console.error(e);iaMsg('Could not make the Word report: '+e.message);}
}
