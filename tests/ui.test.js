import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as core from '../src/core.js';
import * as additions from '../src/additions.js';
import * as custom from '../src/custom.js';
import {compareImport} from '../src/importer.js';

// Lightweight DOM substitute: verifies generated markup and event logic, not browser layout.
function harness(){
 const nodes=new Map(),events={};let focused=null;
 const element=id=>{if(!nodes.has(id))nodes.set(id,{id,innerHTML:'',value:'',textContent:'',dataset:{},hidden:false,disabled:false,classList:{add(){},remove(){},toggle(){}},insertAdjacentHTML(where,html){this.innerHTML=where==='afterbegin'?html+this.innerHTML:this.innerHTML+html;},attrs:{},setAttribute(k,v){this.attrs[k]=String(v);},removeAttribute(k){delete this.attrs[k];},getAttribute(k){return this.attrs[k]??null;},focus(){focused=this.id;},showModal(){},close(){},closest(){return this;}});return nodes.get(id);};
 const nav=['yhteenveto','paastobudjetti','raportti','asetukset'].map(page=>({...element('nav-'+page),dataset:{page}}));
 const ctx=vm.createContext({...core,...additions,...custom,compareImport,budget:additions.totalBudget,sectorBudget:additions.totalSectorBudget,roundingBudget:additions.totalRoundingBudget,console,Intl,Date,Number,JSON,Set,Map,FormData:class{constructor(form){this.values=form.values;}get(key){return this.values[key];}},setTimeout(){return 1;},clearTimeout(){},AbortController,localStorage:{setItem(k,v){this.value=v;},getItem(){return null;}},location:{hash:''},document:{querySelector:s=>element(s.slice(1)),querySelectorAll:()=>nav,addEventListener:(type,fn)=>(events[type]??=[]).push(fn)},window:{addEventListener(){},print(){}},parseExcel:async file=>file.municipality,workbook(){},saveBlob(){},chartPNG(){}});
 let src=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8').replace(/^import .*;\n/gm,'').replace(/^registerAgentTools\(\);\ninit\(\);/m,'');
 vm.runInContext(src,ctx);
 const d=JSON.parse(fs.readFileSync(new URL('../data/dataset.json',import.meta.url)));ctx.fixture=d;
 vm.runInContext('published=clone(fixture);data=clone(fixture);ensureConfigs();render();',ctx);
 return {ctx,element,getFocused:()=>focused,run:s=>vm.runInContext(s,ctx),emit(type,target){for(const fn of events[type]??[])fn({target,preventDefault(){}});}};
}
test('All municipality pages, dialogs and every sector boundary render with verbal status',()=>{
 const h=harness();h.run(`for(const id of [REGION_ID,...data.municipalities.map(m=>m.id)]){current=id;for(const hash of ['yhteenveto','paastobudjetti','raportti','asetukset']){location.hash='#'+hash;render();if(!$('#main').innerHTML)throw Error('Empty view');}for(const s of muni().sectors)openSector(s);}`);
 h.run(`current=data.municipalities[0].id;location.hash='#paastobudjetti';const c=config(),m=muni();c.mode='sectors';c.reduction=0;c.baseYear=2007;c.targetYear=2030;c.baseline.total=1300;for(const s of m.sectors){c.baseline.sectors[s]=100;c.sectorTargets[s]=0;}`);
 for(const [v,color] of [[95,'green'],[100,'green'],[100.1,'yellow'],[101,'yellow'],[101.01,'red'],[103,'red'],[110,'red']]){
  h.run(`for(const s of muni().sectors)muni().observations[latest()].sectors[s]=${v};render();`);
  const html=h.run('sectorTable()').split('<tbody>')[1].split('</tbody>')[0];assert.equal((html.match(new RegExp('traffic '+color,'g'))??[]).length,13);assert.match(html, /traffic-result/);
  for(const row of h.run('sectorRows().slice(1,-1)'))assert.equal(row.at(-1),additions.traffic(v,100).label);
  h.run('openSector(muni().sectors[0])');assert.ok(h.element('dialog-content').innerHTML.includes('traffic '+color));
 }
 h.run(`config().reduction=65;for(const s of muni().sectors)config().sectorTargets[s]=64.95;`);assert.match(h.run('settingsSummary()'),/traffic yellow/);
 h.run(`current=data.municipalities[0].id;config().reduction=0;for(const s of muni().sectors)config().sectorTargets[s]=0;config().baseline.sectors[muni().sectors[0]]=100;`);
});
test('Muu kunta Excel preview, target validation, update, replacement and undo follow UI handlers',async()=>{
 const h=harness();h.emit('change',{id:'municipality',value:'muu-kunta'});assert.match(h.element('main').innerHTML,/Excelistä/);assert.doesNotMatch(h.element('main').innerHTML,/custom-create/);assert.equal(h.element('undo-addition').disabled,true);
 const original=structuredClone(h.run('data.municipalities[0]'));original.id='muu-kunta';original.name='Tampere';original.metadata.importedMunicipalityName='Tampere';h.ctx.file={name:'Tampere.xlsx',municipality:original};
 await h.run('importCustomFiles([file])');assert.match(h.element('custom-import-preview').innerHTML,/Tampere/);assert.equal(h.run('data.otherMunicipality'),undefined);
 h.element('import-base-year').value='2007';h.element('accept-custom-import').onclick();assert.match(h.element('custom-import-error').textContent,/Anna kunnan/);
 h.element('import-target-year').value='2035';h.element('import-reduction').value='70';h.element('accept-custom-import').onclick();assert.equal(h.run('muni().name'),'Tampere');assert.equal(h.run('config().reduction'),70);assert.equal(h.element('undo-addition').disabled,false);
 const source=h.run('config().baseline.sourceFile');h.run("config().confirmed=true;config().mode='sectors';config().sectorTargets.Tieliikenne=80;location.hash='#asetukset';render()");
 const updated=structuredClone(original);updated.years.push(2025);updated.observations[2025]=structuredClone(updated.observations[2024]);updated.metadata.fileName='Tampere-2025.xlsx';h.ctx.file={name:'Tampere-2025.xlsx',municipality:updated};
 await h.run('importCustomFiles([file])');h.element('accept-custom-import').onclick();assert.equal(h.run('latest()'),2025);assert.equal(h.run('config().baseline.sourceFile'),source);assert.equal(h.run('config().confirmed'),true);assert.equal(h.run('config().sectorTargets.Tieliikenne'),80);
 h.emit('change',{id:'budget-year',value:'2029'});h.run("location.hash='#raportti';render()");assert.match(h.element('main').innerHTML,/Tampere/);assert.match(h.element('main').innerHTML,/2029/);
 h.run('undoAddition(data,undo);undo=null;save();render()');assert.equal(h.run('latest()'),2024);
 const another=structuredClone(original);another.name='Lahti';another.metadata.importedMunicipalityName='Lahti';h.ctx.file={name:'Lahti.xlsx',municipality:another};h.run("location.hash='#asetukset';render()");
 await h.run('importCustomFiles([file])');assert.match(h.element('custom-import-preview').innerHTML,/korvaa oman kunnan Tampere/);h.element('import-base-year').value='2007';h.element('import-target-year').value='2030';h.element('import-reduction').value='60';h.element('accept-custom-import').onclick();assert.equal(h.run('muni().name'),'Lahti');assert.equal(h.run('config().reduction'),60);
 h.run('undoAddition(data,undo);undo=null;save();render()');assert.equal(h.run('muni().name'),'Tampere');assert.equal(h.run('config().sectorTargets.Tieliikenne'),80);
});
test('Import accept and undo restore emissions while retaining separately edited target settings',async()=>{
 const h=harness();h.run("location.hash='#asetukset';render()");const m=structuredClone(h.run('data.municipalities[0]'));m.metadata.source='Tuotu aineisto';h.ctx.file={name:'test.xlsx',municipality:m};await h.run('importFiles([file])');h.element('accept-import').onclick();assert.equal(h.run('data.municipalities[0].metadata.source'),'Tuotu aineisto');h.run('data.configs[data.municipalities[0].id].reduction=70');
 h.emit('click',{closest(){return {id:'undo-addition',dataset:{},hasAttribute(){return false;}};}});h.element('confirm-action').onclick();assert.notEqual(h.run('data.municipalities[0].metadata.source'),'Tuotu aineisto');assert.equal(h.run('data.configs[data.municipalities[0].id].reduction'),70);assert.equal(h.element('undo-addition').disabled,true);
});


test('Accessibility: invalid fields identify the error and keep other invalid values visible',()=>{
 const h=harness();h.run("current=data.municipalities[0].id;location.hash='#asetukset';render()");
 const reduction=h.element('reduction'),target=h.element('target-year');
 reduction.value='101';h.emit('input',reduction);assert.equal(reduction.getAttribute('aria-invalid'),'true');assert.equal(reduction.getAttribute('aria-describedby'),'settings-error');
 target.value='2000';h.emit('input',target);assert.equal(target.getAttribute('aria-invalid'),'true');assert.match(h.element('settings-error').textContent,/Vähennystavoitteen/);assert.match(h.element('settings-error').textContent,/Tavoitevuoden/);
 reduction.value='65';h.emit('input',reduction);assert.equal(reduction.getAttribute('aria-invalid'),null);assert.match(h.element('settings-error').textContent,/Tavoitevuoden/);
 target.value='2030';h.emit('input',target);assert.equal(target.getAttribute('aria-invalid'),null);assert.equal(h.element('settings-error').textContent,'');
});
test('Accessibility: regional backup preview announces changes and chart has sector year table',()=>{
 const h=harness();h.run("location.hash='#asetukset';render()");assert.match(h.element('main').innerHTML,/id="backup-preview" aria-live="polite"/);
 h.run("location.hash='#yhteenveto';render()");const html=h.element('main').innerHTML;assert.match(html,/Näytä vuosittaiset toteumat sektoreittain/);assert.match(html,/<th scope="col">Kulutussähkö<\/th>/);assert.match(html,/<th scope="row">2024<\/th>/);
});
test('Accessibility: accepting a custom import moves focus to main and sets a persistent status message',async()=>{
 const h=harness();h.emit('change',{id:'municipality',value:'muu-kunta'});const m=structuredClone(h.run('data.municipalities[0]'));m.id='muu-kunta';m.name='Testikunta';h.ctx.file={name:'Testikunta.xlsx',municipality:m};await h.run('importCustomFiles([file])');
 h.element('import-base-year').value='2007';h.element('accept-custom-import').onclick();assert.equal(h.getFocused(),'import-target-year');assert.equal(h.element('import-target-year').getAttribute('aria-invalid'),'true');
 h.element('import-target-year').value='2030';h.element('import-reduction').value='65';h.element('accept-custom-import').onclick();assert.equal(h.getFocused(),'main');assert.match(h.element('announcements').textContent,/Excel-aineisto otettu käyttöön/);
});
