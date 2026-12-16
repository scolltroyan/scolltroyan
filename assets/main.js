'use strict';
const categories = {
  skin: {title:'Skincare',description:'Explore the building blocks of a daily skincare routine, from cleansing to moisturizing.',items:['Facial cleansers','Serums and facial care','Moisturizers']},
  makeup: {title:'Makeup & accessories',description:'Explore cosmetics and tools for a look that reflects your own style.',items:['Lip color and blush','Eye makeup and palettes','Brushes and accessories']},
  hair: {title:'Hair & body',description:'Discover personal care essentials for your hair, body and everyday routine.',items:['Shampoo and conditioner','Body lotions','Bath and body care']},
  fragrance: {title:'Fragrance',description:'Explore fragrance styles and the scent notes that make each one feel personal.',items:['Fresh and airy notes','Soft floral notes','Warm and comforting notes']}
};
const filters = [...document.querySelectorAll('.filter')];
const products = [...document.querySelectorAll('.product')];
const search = document.getElementById('search');
let selected = 'all';
function updateCollection() {
  const query=search.value.trim().toLowerCase();
  let count=0;
  products.forEach(product=>{
    const match=(selected==='all'||product.dataset.key===selected) && product.dataset.search.includes(query);
    product.hidden=!match;
    if(match) count++;
  });
  filters.forEach(b=>{const active=b.dataset.filter===selected;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  document.getElementById('results').textContent=count+' '+(count===1?'category':'categories');
  document.getElementById('no-results').hidden=count!==0;
}
filters.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;updateCollection();}));
search.addEventListener('input',updateCollection);
document.getElementById('reset').addEventListener('click',()=>{selected='all';search.value='';updateCollection();filters[0].focus();});
const dialog=document.getElementById('category-dialog');
let lastButton=null;
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{
  const key=b.dataset.detail;const category=categories[key];
  document.getElementById('dialog-title').textContent=category.title;
  document.getElementById('dialog-description').textContent=category.description;
  const img=document.getElementById('dialog-image');
  img.src='assets/'+key+'.webp';
  img.alt=b.closest('.product').querySelector('img').alt;
  const list=document.getElementById('dialog-list');
  list.replaceChildren(...category.items.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));
  lastButton=b;
  dialog.showModal();
  dialog.querySelector('.close').focus();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
dialog.addEventListener('close',()=>lastButton?.focus());
const menu=document.querySelector('.menu-toggle');
const nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.querySelector('span').textContent='+';}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');nav.classList.add('open');menu.querySelector('span').textContent='−';}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
updateCollection();
