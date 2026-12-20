const fs=require('fs'),vm=require('vm'),http=require('http');
function mkSheet(name){
  const rows=[];
  const sh={name,
    getLastRow:()=>rows.length,
    getRange(r,c,nr=1,nc=1){const self={
      getValues:()=>{const o=[];for(let i=0;i<nr;i++){const row=[];for(let j=0;j<nc;j++)row.push((rows[r-1+i]||[])[c-1+j]??'');o.push(row)}return o},
      setValues:(v)=>{v.forEach((row,i)=>{rows[r-1+i]=rows[r-1+i]||[];row.forEach((x,j)=>rows[r-1+i][c-1+j]=x)});return self},
      getValue:()=>(rows[r-1]||[])[c-1]??'',
      setValue:(x)=>{rows[r-1]=rows[r-1]||[];rows[r-1][c-1]=x},
      setFontWeight(){return self}};return self},
    setFrozenRows(){}, appendRow:(a)=>{rows.push(a.slice())},
    deleteRows:(s,n)=>{rows.splice(s-1,n)}, deleteRow:(r)=>{rows.splice(r-1,1)}, _rows:rows};
  return sh;
}
function makeApp(path){
  const sheets={Sheet1:mkSheet('Sheet1')}, props={}, cache={};
  const ctx={Logger:{log(){}},
    SpreadsheetApp:{getActiveSpreadsheet:()=>({getSheetByName:n=>sheets[n]||null,insertSheet:n=>sheets[n]=mkSheet(n),getSheets:()=>Object.values(sheets),deleteSheet:s=>{delete sheets[s.name]}})},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v})},
    CacheService:{getScriptCache:()=>({get:k=>cache[k]??null,put:(k,v)=>cache[k]=v,remove:k=>delete cache[k]})},
    LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
    ContentService:{MimeType:{JSON:'json',JAVASCRIPT:'js'},createTextOutput:t=>({t,setMimeType(m){this.m=m;return this}})}};
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(path,'utf8'),ctx);
  return {ctx,sheets,props};
}
module.exports={makeApp};
if(require.main===module){
  const app=makeApp(require('path').join(__dirname,'..','Code.gs')); vm.runInContext('setup()',app.ctx);
  console.log('KEY='+app.props.TEACHER_KEY);
  http.createServer((req,res)=>{
    const u=new URL(req.url,'http://x'); let body='';
    req.on('data',d=>body+=d).on('end',()=>{
      if(u.pathname==='/__age'){const sh=app.sheets.Live,m=+u.searchParams.get('min')*60000;sh._rows.forEach((r,i)=>{if(i>0){r[13]=vm.runInContext('new Date('+(Date.now()-m)+')',app.ctx);r[14]=vm.runInContext('new Date('+(Date.now()-m)+')',app.ctx)}});res.end('aged');return}
      if(u.pathname==='/__dump'){res.end(JSON.stringify({live:app.sheets.Live._rows,log:app.sheets.Log._rows.length}));return}
      let o;
      if(req.method==='POST'){app.ctx.__e={postData:{contents:body}};o=vm.runInContext('doPost(__e)',app.ctx)}
      else{app.ctx.__e={parameter:Object.fromEntries(u.searchParams)};o=vm.runInContext('doGet(__e)',app.ctx)}
      res.writeHead(200,{'Content-Type':o.m==='js'?'application/javascript':'application/json'});res.end(o.t);
    });
  }).listen(8787,()=>console.log('up'));
}
