import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');

// A tiny DOM adapter for script-level smoke checks without browser downloads.
// It validates initialization and event wiring, not real-browser layout.
class Node {
  constructor(tag='div',id=''){this.tagName=tag;this.id=id;this.children=[];this.handlers={};this.attrs={};this.value='';this._text='';this.className='';this.hidden=false;this.disabled=false;}
  append(...v){this.children.push(...v);}
  replaceChildren(...v){this.children=[...v];this._text='';}
  setAttribute(k,v){this.attrs[k]=String(v);}
  addEventListener(k,h){(this.handlers[k]??=[]).push(h);}
  dispatchEvent(e){for(const h of this.handlers[e.type]||[])h(e);return true;}
  click(){if(!this.disabled)this.dispatchEvent({type:'click'});}
  focus(){}
  select(){}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(x=>typeof x==='string'?x:x.textContent).join('');}
}
function bootstrap(seed){
  const roots=[],document=new Node('document');
  const ids=[...html.matchAll(/<([a-z]+)\b([^>]*\bid="([^"]+)"[^>]*)>/gi)];
  assert.equal(ids.length,new Set(ids.map(x=>x[3])).size,'static HTML IDs must be unique');
  for(const [,tag,attrs,id] of ids){const n=new Node(tag,id);n.value=attrs.match(/\bvalue="([^"]*)"/)?.[1]??'';n.hidden=/\bhidden\b/.test(attrs);roots.push(n);}
  function find(id,nodes){for(const n of nodes){if(typeof n==='string')continue;if(n.id===id)return n;const child=find(id,n.children);if(child)return child;}return null;}
  document.getElementById=id=>find(id,roots);
  document.createElement=tag=>new Node(tag);
  document.createTextNode=t=>String(t);
  const storage=new Map(seed||[]);
  const context=vm.createContext({document,localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k)},confirm:()=>true,Event:class{constructor(type){this.type=type;}},console,setTimeout,Blob,URL,navigator:{clipboard:{writeText:async()=>{}}}});
  for(const m of html.matchAll(/<script(?: [^>]+)?>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],context);
  const get=id=>{const n=document.getElementById(id);assert.ok(n,'Missing DOM node: '+id);return n;};
  const input=(id,value,event='input')=>{const n=get(id);n.value=String(value);n.dispatchEvent({type:event});};
  const click=id=>get(id).click();
  return {get,input,click,storage};
}
test('all six tabs initialize and switch on click',()=>{
  const {get,click}=bootstrap();
  for(const name of ['listing','profit','quote','catalog','fees','calendar']){click(name+'Tab');assert.equal(get(name+'Panel').hidden,false);assert.equal(get(name+'Tab').attrs['aria-selected'],'true');}
  assert.ok(get('quoteFloor').textContent.includes('10.51'));
  assert.equal(get('catalogRows').children.length,7);
  assert.ok(get('calendarRows').children.length>=18);
});
test('quote responds to input and persists',()=>{
  const {get,input,storage}=bootstrap();const before=get('quoteFloor').textContent;input('q_cost',9);assert.notEqual(get('quoteFloor').textContent,before);
  const next=bootstrap(storage);assert.equal(next.get('q_cost').value,'9');assert.equal(next.get('quoteFloor').textContent,get('quoteFloor').textContent);
});
test('catalog can compare supplier costs and transfer a product to quote',()=>{
  const {get,click,input}=bootstrap();input('catalogQty',25);
  const row=get('catalogRows').children[0];
  function fill(n,v){n.value=String(v);n.dispatchEvent({type:'input'});}
  fill(row.children[1].children[0],12);
  const a=row.children[2].children[0],b=row.children[3].children[0];
  for(const [i,v] of [5,6,2].entries())fill(a.children[i].children[1],v);
  for(const [i,v] of [5.6,2,.8].entries())fill(b.children[i].children[1],v);
  assert.ok(get('catalogCompare0').textContent.includes('17.80'));click('catalogQuoteB0');
  assert.equal(get('q_cost').value,'5.6');assert.equal(get('q_retail').value,'12');assert.equal(get('quotePanel').hidden,false);
});
test('fee calculation and transfer requires rate, then populates quote',()=>{
  const {get,input,click}=bootstrap();assert.equal(get('feeTotal').textContent,'—');
  input('feeFx',40);assert.ok(get('feeTotal').textContent.startsWith('USD '));
  click('feeToQuote');assert.equal(Number(get('q_rate').value),14.67);assert.ok(Math.abs(Number(get('q_orderFee').value)-.35)<1e-9);
  assert.equal(get('quotePanel').hidden,false);
});
test('calendar custom event appears and clear resets inputs',()=>{
  const {get,input,click,storage}=bootstrap();input('c_year',2027);input('customEventName','School Day');input('customEventDate','2027-02-04');click('customEventAdd');
  assert.ok(get('calendarRows').textContent.includes('School Day'));
  click('clearAll');assert.equal(storage.has('listingbench-seller-v2'),false);assert.equal(storage.has('listingbench-v1'),false);assert.equal(get('catalogRows').children.length,7);assert.equal(get('calendarRows').textContent.includes('School Day'),false);
});
