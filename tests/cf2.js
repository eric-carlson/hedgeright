const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:850}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue();
   if(u.includes('leaflet.min.js')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.js'),contentType:'application/javascript'});
   if(u.includes('leaflet.min.css')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.css'),contentType:'text/css'});
   r.abort(); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'),{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{ S=defaultState(); normalizeState(); hideStart(); finishBoot(); document.getElementById('busy').style.display='none'; UI.confirm=async()=>true; UI.toast=()=>{}; });
 const r=await pg.evaluate(()=>{ const o={}; const base=S.species.find(x=>x.id==='cparryi')||S.species[0];
  const clone=(id,common,sci)=>{ const c=JSON.parse(JSON.stringify(base)); c.id=id; c.common=common; c.sci=sci; c.coastal=true; S.species.push(c); return c; };
  clone('xsd','Seaside Daisy','Erigeron glaucus'); clone('xia','Island Alum Root','Heuchera maxima');
  setMode('hedge'); const mk=(y)=>{ const a=map.containerPointToLatLng([300,y]), b2=map.containerPointToLatLng([600,y]); tmpPts=[[a.lat,a.lng],[b2.lat,b2.lng]]; finishDraw(); return curHedge(); };
  const h1=mk(300), h2=mk(450); const cnt=h=>h.rows.reduce((a,r)=>a+r.plants.filter(p=>p.sp==='xsd'||p.sp==='xia').length,0);
  S.sel.hedge=h2.id; populateHedge(h1); o.fillOther=cnt(h1);
  S.sel.hedge=null; o.poolNone=candidatePool(h2).some(s=>s.id==='xsd'||s.id==='xia'); S.sel.hedge=h1.id; o.poolOther=candidatePool(h2).some(s=>s.id==='xsd'||s.id==='xia'); S.sel.hedge=null; try{ populateHedge(h2); o.fillNone=cnt(h2); }catch(e){ o.errNone=e.message; }
  return o; });
 console.log(JSON.stringify(r),errs); await b.close(); })();
