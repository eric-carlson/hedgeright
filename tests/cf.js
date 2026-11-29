const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:850}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue();
   if(u.includes('leaflet.min.js')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.js'),contentType:'application/javascript'});
   if(u.includes('leaflet.min.css')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.css'),contentType:'text/css'});
   r.abort(); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'),{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{ S=defaultState(); normalizeState(); hideStart(); finishBoot(); document.getElementById('busy').style.display='none'; UI.confirm=async()=>true; UI.toast=()=>{}; });
 const r=await pg.evaluate(()=>{ const o={}; const t=[{common:'CA Seaside Daisy',sci:'Erigeron x Wayne Roderick'},{common:'Seaside Daisy',sci:"Erigeron glaucus 'Wayne Roderick'"},{common:'Island Alum Root',sci:'Heuchera maxima'},{common:'CA Island Alum Root',sci:'Heuchera maxima',coastal:null},{common:'Island Alum Root',sci:'Heuchera maxima',coastal:false},{common:'Catalina Cherry',sci:'Prunus ilicifolia ssp. lyonii'},{common:'Coffeeberry',sci:'Frangula californica'},{common:'Toyon',sci:'Heteromeles arbutifolia'}];
  o.t=t.map(x=>x.common+':'+isCoastalSp(x)); 
  // real library
  o.lib=S.species.filter(isCoastalSp).map(s=>s.common); 
  const base=S.species.find(x=>x.id==='cparryi')||S.species[0]; const clone=(id,common,sci)=>{ const c=JSON.parse(JSON.stringify(base)); c.id=id; c.common=common; c.sci=sci; delete c.coastal; S.species.push(c); return c; };
  const sd=clone('xsd','CA Seaside Daisy','Erigeron x Wayne Roderick'), ia=clone('xia','Island Alum Root','Heuchera maxima'); sd.moisture=ia.moisture='dry';
  setMode('hedge'); const a=map.containerPointToLatLng([300,400]), b2=map.containerPointToLatLng([600,400]); tmpPts=[[a.lat,a.lng],[b2.lat,b2.lng]]; finishDraw(); const h=curHedge(); populateHedge(h);
  const bad=new Set(S.species.filter(isCoastalSp).map(s=>s.id)); o.coastalIds=[...bad].join(','); o.planted=h.rows.reduce((a,r)=>a+r.plants.filter(p=>bad.has(p.sp)).length,0); return o; });
 console.log(JSON.stringify(r),errs); await b.close(); })();
