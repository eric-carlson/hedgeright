const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1300,height:850}}); const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue();
   if(u.includes('leaflet.min.js')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.js'),contentType:'application/javascript'});
   if(u.includes('leaflet.min.css')) return r.fulfill({path:require.resolve('leaflet/dist/leaflet.css'),contentType:'text/css'});
   r.abort(); });
 await pg.goto('file://'+require('path').resolve(__dirname,'../index.html'),{waitUntil:'domcontentloaded'}); await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{ S=defaultState(); normalizeState(); hideStart(); finishBoot(); document.getElementById('busy').style.display='none'; UI.confirm=async()=>true; window._t=[]; UI.toast=m=>window._t.push(m); });
 const r=await pg.evaluate(async()=>{ try{ const o={}; const c=map.getCenter(); const d=0.0004;
  addPondPoly([[c.lat-d,c.lng-d],[c.lat-d,c.lng+d],[c.lat+d,c.lng+d],[c.lat+d,c.lng-d]]); setMode('select'); drawAll();
  const n=R().water.nodes.find(x=>x.kind==='pond'); o.sel=S.sel.wnode===n.id; o.a0=+n.acres.toFixed(3);
  o.handles=document.querySelectorAll('.pvx').length; o.mids=document.querySelectorAll('.pvx.mid').length;
  // drag corner 0 outward
  pondPolyEdit(n.id,'t',q=>{ q.poly[0]=[q.poly[0][0]-0.0004,q.poly[0][1]-0.0004]; }); o.a1=+R().water.nodes[0].acres.toFixed(3); o.edited=R().water.nodes[0].polyEdited; o.orig=R().water.nodes[0].polyOrig.length;
  pondPolyEdit(n.id,'t',q=>{ q.poly.splice(1,0,[c.lat,c.lng-0.0006]); }); o.n5=R().water.nodes[0].poly.length; o.handles2=document.querySelectorAll('.pvx').length;
  showTab('water'); renderPanels(); o.btn=/Restore original outline/.test(document.body.textContent); o.outl=(document.body.textContent.match(/Outline: [^.]*./)||[''])[0];
  undo(); o.undone=R().water.nodes[0].poly.length;
  pondPolyReset(n.id); o.reset=R().water.nodes[0].poly.length+' '+R().water.nodes[0].polyEdited+' '+(+R().water.nodes[0].acres.toFixed(3));
  // real marker events
  return o; }catch(e){ return 'ERR '+e.message+e.stack.slice(0,500); } });
 console.log(JSON.stringify(r));
 const before=await pg.evaluate(()=>R().water.nodes[0].poly.length+' '+R().water.nodes[0].acres.toFixed(3));
 const bb=await pg.locator('.pvx:not(.mid)').first().boundingBox(); await pg.mouse.move(bb.x+9,bb.y+9); await pg.mouse.down(); await pg.mouse.move(bb.x-40,bb.y-40,{steps:6}); await pg.mouse.up(); await pg.waitForTimeout(300);
 const after=await pg.evaluate(()=>R().water.nodes[0].poly.length+' '+R().water.nodes[0].acres.toFixed(3)+' '+R().water.nodes[0].polyEdited);
 const mb=await pg.locator('.pvx.mid').first().boundingBox(); await pg.mouse.click(mb.x+7,mb.y+7); await pg.waitForTimeout(300);
 const added=await pg.evaluate(()=>R().water.nodes[0].poly.length);
 const hb=await pg.locator('.pvx:not(.mid)').nth(2).boundingBox(); await pg.mouse.dblclick(hb.x+9,hb.y+9); await pg.waitForTimeout(300);
 const removed=await pg.evaluate(()=>R().water.nodes[0].poly.length);
 console.log(before,'|',after,'| added',added,'| removed',removed,errs,await pg.evaluate(()=>window._t.slice(-3))); await b.close(); })();
