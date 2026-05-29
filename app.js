fetch('GAMES.json')
.then(r=>r.json())
.then(data=>{
const games=Object.entries(data.DATA);
const box=document.getElementById('games');

function gb(v){return (v/(1024**3)).toFixed(2)+' GB';}

function render(list){
box.innerHTML='';
for(const [url,g] of list){
box.innerHTML += `
<div class="card">
<img src="${g.cover_url}">
<h3>${g.name}</h3>
<p>Size: ${gb(g.size)}</p>
<a class="btn" href="${url}" target="_blank">Download</a>
</div>`;
}
}

render(games);

document.getElementById('search').addEventListener('input',e=>{
const q=e.target.value.toLowerCase();
render(games.filter(([u,g])=>g.name.toLowerCase().includes(q)));
});
});
