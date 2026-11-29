const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:850}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue();
   if(u.includes('leaflet.min.js')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.js'),contentType:'application/javascript'});
   if(u.includes('leaflet.min.css')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.css'),contentType:'text/css'});
   r.abort(); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'),{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{ S=defaultState(); normalizeState(); hideStart(); finishBoot(); document.getElementById('busy').style.display='none'; UI.confirm=async()=>true; UI.toast=()=>{}; });
 const r=await pg.evaluate(()=>{ const o={}; S.species.forEach(sp=>{ sp.containers=[{container:'1g',price:10,stock:500}]; });
  const bb=SP('blackberry'); o.hasBB=!!bb; if(bb) bb.containers=[{container:'1g',price:14,stock:2}];
  const mg=S.species.find(x=>/mugwort/i.test(x.common)); if(mg) mg.containers=[{container:'1g',price:5,stock:16}];
  R().inStockOnly=true; setMode('hedge'); const A=map.getCenter(); const m=toXY([A.lat,A.lng]); const B=toLL([m[0]+256*0.3048,m[1]]); tmpPts=[[A.lat,A.lng],B]; finishDraw(); const h=curHedge(); h.rows[0].fill='dense';
  
  populateHedge(h); const cnt={}; h.rows[0].plants.forEach(p=>cnt[p.sp]=(cnt[p.sp]||0)+1); o.bbN=cnt.blackberry||0; o.mgN=mg?(cnt[mg.id]||0):null; o.total=h.rows[0].plants.length;
  o.dbg={bb:h.rows[0].plants.filter(p=>p.sp==='blackberry').length, mg:mg?h.rows[0].plants.filter(p=>p.sp===mg.id).length:null, sig:h.autoSig===plantSig(h)}; o.lines=shopLines(h).filter(l=>/blackberry|mugwort/i.test(l.sp.common)).map(l=>l.sp.common+' n='+l.n+' rn='+l.rn+' stock='+l.stock); o.fixes=h.autoLog.filter(x=>/in stock/.test(x)).map(x=>x.slice(0,200)); return o; });
 console.log(JSON.stringify(r,null,1),errs); await b.close(); })();
