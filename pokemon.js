const params=new URLSearchParams(location.search);
const id=Number(params.get("id"));
const typeNames={normal:"Normal",fire:"Fuego",water:"Agua",grass:"Planta",electric:"Eléctrico",ice:"Hielo",fighting:"Lucha",poison:"Veneno",ground:"Tierra",flying:"Volador",psychic:"Psíquico",bug:"Bicho",rock:"Roca",ghost:"Fantasma",dragon:"Dragón",steel:"Acero",fairy:"Hada"};
const statNames={"hp":"PS","attack":"Ataque","defense":"Defensa","special-attack":"Ataque especial","special-defense":"Defensa especial","speed":"Velocidad"};
const officialArt=id=>"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+id+".png";
const $=selector=>document.querySelector(selector);
function titleCase(value){return value.replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());}
function showError(){ $("#loading").hidden=true;$("#error").hidden=false;}
async function start(){
 if(!Number.isInteger(id)||id<1||id>1025){showError();return;}
 try{
  const [p,s]=await Promise.all([fetch("https://pokeapi.co/api/v2/pokemon/"+id).then(r=>{if(!r.ok)throw Error();return r.json();}),fetch("https://pokeapi.co/api/v2/pokemon-species/"+id).then(r=>{if(!r.ok)throw Error();return r.json();})]);
  document.title=titleCase(p.name)+" · MEGA POKÉDEX";
  $("#number").textContent="N.º "+String(id).padStart(3,"0");
  $("#name").textContent=titleCase(p.name);
  $("#artwork").src=officialArt(id);$("#artwork").alt="Ilustración oficial de "+p.name;
  $("#types").innerHTML=p.types.map(t=>'<span class="type-pill">'+(typeNames[t.type.name]||titleCase(t.type.name))+'</span>').join("");
  const entry=s.flavor_text_entries.find(x=>x.language.name==="es")||s.flavor_text_entries.find(x=>x.language.name==="en");
  $("#flavor").textContent=entry?entry.flavor_text.replace(/[\n\f]/g," "):"Descubre los datos y características de este Pokémon.";
  const height=(p.height/10).toLocaleString("es-ES")+" m",weight=(p.weight/10).toLocaleString("es-ES")+" kg";
  $("#facts").innerHTML='<div class="fact"><span>Altura</span><strong>'+height+'</strong></div><div class="fact"><span>Peso</span><strong>'+weight+'</strong></div><div class="fact"><span>Experiencia base</span><strong>'+p.base_experience+'</strong></div><div class="fact"><span>Especie</span><strong>'+titleCase(s.genera.find(x=>x.language.name==="es")?.genus||"Pokémon")+'</strong></div><div class="fact"><span>Grupos huevo</span><strong>'+s.egg_groups.map(x=>titleCase(x.name)).join(", ")+'</strong></div><div class="fact"><span>Ratio captura</span><strong>'+s.capture_rate+'</strong></div>';
  $("#abilities").innerHTML=p.abilities.map(a=>'<span class="ability">'+titleCase(a.ability.name)+(a.is_hidden?" · Oculta":"")+'</span>').join("");
  $("#stats").innerHTML=p.stats.map(st=>'<div class="stat-row"><span class="stat-name">'+(statNames[st.stat.name]||titleCase(st.stat.name))+'</span><div class="stat-track"><div class="stat-fill" style="width:'+Math.min(100,st.base_stat/255*100)+'%"></div></div><span class="stat-value">'+st.base_stat+'</span></div>').join("");
  $("#moves").innerHTML=p.moves.slice(0,18).map(m=>'<div class="move-card">'+titleCase(m.move.name)+'</div>').join("");
  loadEvolutions(s);
  $("#loading").hidden=true;$("#pokemon-content").hidden=false;
 }catch(error){showError();}
}
async function loadEvolutions(species){
 try{
  const chain=await fetch(species.evolution_chain.url).then(r=>r.json());
  const ids=[];
  function walk(node){const match=node.species.url.match(/\/pokemon-species\/(\d+)\//);if(match)ids.push({id:Number(match[1]),name:node.species.name});node.evolves_to.forEach(walk);}
  walk(chain.chain);
  $("#evolution-chain").innerHTML=ids.map((item,index)=>'<a class="evo-card" href="pokemon.html?id='+item.id+'"><img loading="lazy" src="'+officialArt(item.id)+'" alt="'+item.name+'"><strong>'+titleCase(item.name)+'</strong><small>N.º '+String(item.id).padStart(3,"0")+'</small></a>'+(index<ids.length-1?'<span class="evo-arrow">→</span>':"")).join("");
 }catch(error){$("#evolution-chain").textContent="No se ha podido cargar la información evolutiva.";}
}
start();
