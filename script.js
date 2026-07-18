function add(id,prefix,roman){
const g=document.getElementById(id);
for(let i=1;i<=7;i++){
let d=document.createElement('div');
d.className='card';
let file=`jadwal/${prefix}${i}.html`;
d.innerHTML=`<h3>${roman} ${i}</h3><a href="${file}">Buka Jadwal</a>`;
g.appendChild(d);
}}
add('cards','x','X');add('cards11','xi','XI');add('cards12','xii','XII');
document.getElementById('search').oninput=e=>{
let t=e.target.value.toUpperCase();
document.querySelectorAll('.card').forEach(c=>{
c.style.display=c.innerText.toUpperCase().includes(t)?'block':'none';
});
};
