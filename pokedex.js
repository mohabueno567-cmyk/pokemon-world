const pokemon = [
{id:1,name:"Bulbasaur",types:["Planta","Veneno"],description:"Este Pokémon lleva una semilla en el lomo que crece con él. Le encanta descansar bajo el sol."},
{id:2,name:"Ivysaur",types:["Planta","Veneno"],description:"La semilla de su espalda ha crecido y está a punto de florecer."},
{id:3,name:"Venusaur",types:["Planta","Veneno"],description:"La gran flor de su espalda desprende un aroma especial cuando recibe luz solar."},
{id:4,name:"Charmander",types:["Fuego"],description:"La llama de su cola refleja su energía y su estado de ánimo."},
{id:5,name:"Charmeleon",types:["Fuego"],description:"Tiene un carácter competitivo y utiliza sus poderosas llamas para combatir."},
{id:6,name:"Charizard",types:["Fuego","Volador"],description:"Puede volar muy alto y lanzar llamaradas intensas."},
{id:7,name:"Squirtle",types:["Agua"],description:"Se protege con su caparazón y lanza chorros de agua con gran precisión."},
{id:8,name:"Wartortle",types:["Agua"],description:"Su cola cubierta de pelo es símbolo de longevidad."},
{id:9,name:"Blastoise",types:["Agua"],description:"Su caparazón contiene potentes cañones de agua."},
{id:10,name:"Caterpie",types:["Bicho"],description:"Se desplaza por los bosques y utiliza sus antenas para defenderse."},
{id:11,name:"Metapod",types:["Bicho"],description:"Permanece protegido dentro de una dura cubierta mientras evoluciona."},
{id:12,name:"Butterfree",types:["Bicho","Volador"],description:"Sus alas están cubiertas de un polvo que repele el agua."},
{id:13,name:"Weedle",types:["Bicho","Veneno"],description:"Vive entre la hierba y tiene un pequeño aguijón en la cabeza."},
{id:14,name:"Kakuna",types:["Bicho","Veneno"],description:"Espera tranquilamente mientras su cuerpo se prepara para evolucionar."},
{id:15,name:"Beedrill",types:["Bicho","Veneno"],description:"Es muy veloz y suele proteger su territorio en grupo."},
{id:16,name:"Pidgey",types:["Normal","Volador"],description:"Es un Pokémon tranquilo que se encuentra en muchos caminos."},
{id:17,name:"Pidgeotto",types:["Normal","Volador"],description:"Vuela sobre grandes territorios en busca de alimento."},
{id:18,name:"Pidgeot",types:["Normal","Volador"],description:"Sus alas le permiten volar a gran velocidad."},
{id:19,name:"Rattata",types:["Normal"],description:"Tiene dientes fuertes que crecen continuamente."},
{id:20,name:"Raticate",types:["Normal"],description:"Sus grandes incisivos pueden roer materiales muy resistentes."},
{id:21,name:"Spearow",types:["Normal","Volador"],description:"Compensa su pequeño tamaño con una gran energía."},
{id:22,name:"Fearow",types:["Normal","Volador"],description:"Tiene un cuello y un pico largos que utiliza para buscar comida."},
{id:23,name:"Ekans",types:["Veneno"],description:"Se desliza por la hierba sin hacer apenas ruido."},
{id:24,name:"Arbok",types:["Veneno"],description:"El dibujo de su capucha sirve para intimidar a sus rivales."},
{id:25,name:"Pikachu",types:["Eléctrico"],description:"Almacena electricidad en sus mejillas y la libera cuando es necesario."},
{id:26,name:"Raichu",types:["Eléctrico"],description:"Puede descargar grandes cantidades de electricidad."},
{id:27,name:"Sandshrew",types:["Tierra"],description:"Se enrolla formando una bola para protegerse del peligro."},
{id:28,name:"Sandslash",types:["Tierra"],description:"Sus púas le ayudan a defenderse y escalar superficies."},
{id:29,name:"Nidoran♀",types:["Veneno"],description:"Es pequeño y atento; sus orejas detectan sonidos lejanos."},
{id:30,name:"Nidorina",types:["Veneno"],description:"Es más tranquila cuando está con sus seres queridos."}
];
const typeNames=["Normal","Fuego","Agua","Planta","Eléctrico","Hielo","Lucha","Veneno","Tierra","Volador","Psíquico","Bicho","Roca","Fantasma","Dragón","Acero","Hada"];
const typeColors={"Normal":"#a8a878","Fuego":"#f08030","Agua":"#6890f0","Planta":"#78c850","Eléctrico":"#f8d030","Hielo":"#98d8d8","Lucha":"#c03028","Veneno":"#a040a0","Tierra":"#e0c068","Volador":"#a890f0","Psíquico":"#f85888","Bicho":"#a8b820","Roca":"#b8a038","Fantasma":"#705898","Dragón":"#7038f8","Acero":"#b8b8d0","Hada":"#ee99ac"};
const grid=document.querySelector("#pokemon-grid");
const searchInput=document.querySelector("#search-input");
const filters=document.querySelector("#type-filters");
const favoritesOnly=document.querySelector("#favorites-only");
const favoriteKey="megaPokedexFavorites";
let selectedType="";
let favorites=loadFavorites();
function loadFavorites(){try{return JSON.parse(localStorage.getItem(favoriteKey))||[]}catch(error){return []}}
function saveFavorites(){localStorage.setItem(favoriteKey,JSON.stringify(favorites));}
function sprite(id){return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+id+".png";}
function typeTag(type){return '<span class="type-tag" style="background:'+typeColors[type]+'22;color:'+typeColors[type]+'">'+type+'</span>';}
function renderTypeFilters(){filters.innerHTML=typeNames.map(type=>'<button type="button" class="type-filter '+(selectedType===type?"active":"")+'" data-type="'+type+'">'+type+'</button>').join("");}
function filteredPokemon(){const term=searchInput.value.trim().toLocaleLowerCase("es");return pokemon.filter(p=>{const nameMatch=p.name.toLocaleLowerCase("es").includes(term);const numberMatch=String(p.id).includes(term)||String(p.id).padStart(3,"0").includes(term);const matchesText=!term||nameMatch||numberMatch;const matchesType=!selectedType||p.types.includes(selectedType);const matchesFavorite=!favoritesOnly.checked||favorites.includes(p.id);return matchesText&&matchesType&&matchesFavorite;});}
function render(){const list=filteredPokemon();grid.innerHTML=list.map(p=>'<article class="pokemon-card" tabindex="0" role="button" data-id="'+p.id+'" aria-label="Ver ficha de '+p.name+'"><button class="favorite-button '+(favorites.includes(p.id)?"selected":"")+'" data-favorite="'+p.id+'" type="button" aria-label="Marcar favorito">'+(favorites.includes(p.id)?"★":"☆")+'</button><img src="'+sprite(p.id)+'" alt="'+p.name+'" loading="lazy"><div class="pokemon-number">N.º '+String(p.id).padStart(3,"0")+'</div><h3>'+p.name+'</h3><div class="card-types">'+p.types.map(typeTag).join("")+'</div></article>').join("");document.querySelector("#total-count").textContent=pokemon.length;document.querySelector("#visible-count").textContent=list.length;document.querySelector("#favorite-count").textContent=favorites.length;document.querySelector("#results-label").textContent=list.length+" resultados";document.querySelector("#empty-state").hidden=list.length!==0;}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];saveFavorites();render();}
function openDetail(id){const p=pokemon.find(item=>item.id===id);if(!p)return;const panel=document.querySelector("#detail-panel");document.querySelector("#detail-content").innerHTML='<div class="detail-content"><img src="'+sprite(p.id)+'" alt="'+p.name+'"><div><span class="detail-number">N.º '+String(p.id).padStart(3,"0")+'</span><h3>'+p.name+'</h3><div class="card-types">'+p.types.map(typeTag).join("")+'</div><p>'+p.description+'</p><button class="button" type="button" data-detail-favorite="'+p.id+'">'+(favorites.includes(p.id)?"★ Quitar de favoritos":"☆ Añadir a favoritos")+'</button></div></div>';panel.hidden=false;panel.scrollIntoView({behavior:"smooth",block:"nearest"});}
filters.addEventListener("click",event=>{const button=event.target.closest("[data-type]");if(!button)return;selectedType=selectedType===button.dataset.type?"":button.dataset.type;renderTypeFilters();render();});
grid.addEventListener("click",event=>{const favoriteButton=event.target.closest("[data-favorite]");if(favoriteButton){event.stopPropagation();toggleFavorite(Number(favoriteButton.dataset.favorite));return;}const card=event.target.closest("[data-id]");if(card)openDetail(Number(card.dataset.id));});
grid.addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-id]")){event.preventDefault();openDetail(Number(event.target.dataset.id));}});
document.querySelector("#detail-content").addEventListener("click",event=>{const button=event.target.closest("[data-detail-favorite]");if(button){toggleFavorite(Number(button.dataset.detailFavorite));openDetail(Number(button.dataset.detailFavorite));}});
searchInput.addEventListener("input",render);
favoritesOnly.addEventListener("change",render);
document.querySelector("#clear-search").addEventListener("click",()=>{searchInput.value="";render();searchInput.focus();});
document.querySelector("#show-all").addEventListener("click",()=>{selectedType="";favoritesOnly.checked=false;searchInput.value="";renderTypeFilters();render();});
document.querySelector("#reset-filters").addEventListener("click",()=>{selectedType="";favoritesOnly.checked=false;searchInput.value="";renderTypeFilters();render();});
document.querySelector("#close-detail").addEventListener("click",()=>{document.querySelector("#detail-panel").hidden=true;});
renderTypeFilters();render();
