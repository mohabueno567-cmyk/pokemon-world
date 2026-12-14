
// =====================================
// POKEMON WORLD
// =====================================


// =====================================
// DATOS DE LOS JUEGOS
// =====================================

const juegosInfo = {

    "rojo-fuego": {
        nombre: "Pokémon Rojo Fuego",
        imagen: "imagenes/rojo-fuego.png",
        region: "Kanto",
        consola: "Game Boy Advance",
        anio: "2004",
        descripcion:
            "Viaja por Kanto, consigue las ocho medallas, " +
            "enfréntate al Team Rocket y completa tu Pokédex.",

        pokedex: [
            {numero: 1, nombre: "Bulbasaur", tipo: "Planta / Veneno"},
            {numero: 4, nombre: "Charmander", tipo: "Fuego"},
            {numero: 7, nombre: "Squirtle", tipo: "Agua"},
            {numero: 25, nombre: "Pikachu", tipo: "Eléctrico"},
            {numero: 39, nombre: "Jigglypuff", tipo: "Normal"},
            {numero: 150, nombre: "Mewtwo", tipo: "Psíquico"},
            {numero: 6, nombre: "Charizard", tipo: "Fuego / Volador"},
            {numero: 9, nombre: "Blastoise", tipo: "Agua"},
            {numero: 3, nombre: "Venusaur", tipo: "Planta / Veneno"},
            {numero: 94, nombre: "Gengar", tipo: "Fantasma / Veneno"},
            {numero: 133, nombre: "Eevee", tipo: "Normal"},
            {numero: 143, nombre: "Snorlax", tipo: "Normal"}
        ]
    },

    "esmeralda": {
        nombre: "Pokémon Esmeralda",
        imagen: "imagenes/esmeralda.png",
        region: "Hoenn",
        consola: "Game Boy Advance",
        anio: "2005",
        descripcion:
            "Explora Hoenn, descubre los planes del Equipo Aqua " +
            "y el Equipo Magma y enfréntate al desafío de la región.",

        pokedex: [
            {numero: 252, nombre: "Treecko", tipo: "Planta"},
            {numero: 255, nombre: "Torchic", tipo: "Fuego"},
            {numero: 258, nombre: "Mudkip", tipo: "Agua"},
            {numero: 263, nombre: "Zigzagoon", tipo: "Normal"},
            {numero: 280, nombre: "Ralts", tipo: "Psíquico"},
            {numero: 384, nombre: "Rayquaza", tipo: "Dragón / Volador"}
        ]
    },

    "platino": {
        nombre: "Pokémon Platino",
        imagen: "imagenes/platino.png",
        region: "Sinnoh",
        consola: "Nintendo DS",
        anio: "2009",
        descripcion:
            "Descubre Sinnoh, investiga los misterios del Mundo " +
            "Distorsión y detén los planes del Equipo Galaxia.",

        pokedex: [
            {numero: 387, nombre: "Turtwig", tipo: "Planta"},
            {numero: 390, nombre: "Chimchar", tipo: "Fuego"},
            {numero: 393, nombre: "Piplup", tipo: "Agua"},
            {numero: 403, nombre: "Shinx", tipo: "Eléctrico"},
            {numero: 447, nombre: "Riolu", tipo: "Lucha"},
            {numero: 487, nombre: "Giratina", tipo: "Fantasma / Dragón"}
        ]
    },

    "negro": {
        nombre: "Pokémon Negro",
        imagen: "imagenes/negro.png",
        region: "Teselia",
        consola: "Nintendo DS",
        anio: "2011",
        descripcion:
            "Explora Teselia y conoce a N, al Equipo Plasma " +
            "y a una nueva generación de Pokémon.",

        pokedex: [
            {numero: 495, nombre: "Snivy", tipo: "Planta"},
            {numero: 498, nombre: "Tepig", tipo: "Fuego"},
            {numero: 501, nombre: "Oshawott", tipo: "Agua"},
            {numero: 504, nombre: "Patrat", tipo: "Normal"},
            {numero: 570, nombre: "Zorua", tipo: "Siniestro"},
            {numero: 643, nombre: "Reshiram", tipo: "Dragón / Fuego"}
        ]
    },

    "blanco": {
        nombre: "Pokémon Blanco",
        imagen: "imagenes/blanco.png",
        region: "Teselia",
        consola: "Nintendo DS",
        anio: "2011",
        descripcion:
            "Atraviesa Teselia, conoce a sus entrenadores " +
            "y descubre los secretos de la historia Pokémon.",

        pokedex: [
            {numero: 495, nombre: "Snivy", tipo: "Planta"},
            {numero: 498, nombre: "Tepig", tipo: "Fuego"},
            {numero: 501, nombre: "Oshawott", tipo: "Agua"},
            {numero: 506, nombre: "Lillipup", tipo: "Normal"},
            {numero: 577, nombre: "Solosis", tipo: "Psíquico"},
            {numero: 646, nombre: "Kyurem", tipo: "Dragón / Hielo"}
        ]
    }
};


// =====================================
// ELEMENTOS DE LA PAGINA
// =====================================

const inicio = document.getElementById("inicio");
const paginaJuego = document.getElementById("pagina-juego");

const tarjetas = document.querySelectorAll(".juego");

const buscador = document.getElementById("buscador");
const buscadorPokedex =
    document.getElementById("buscador-pokedex");

const listaPokedex =
    document.getElementById("lista-pokedex");

let juegoActualId = null;


// =====================================
// ABRIR UN JUEGO
// =====================================

function mostrarJuego(id) {

    const juego = juegosInfo[id];

    if (!juego) return;

    juegoActualId = id;

    inicio.hidden = true;
    paginaJuego.hidden = false;

    document.getElementById("nombre-juego").textContent =
        juego.nombre;

    document.getElementById("imagen-juego").src =
        juego.imagen;

    document.getElementById("imagen-juego").alt =
        juego.nombre;

    document.getElementById("region-juego").textContent =
        "🌍 Región: " + juego.region;

    document.getElementById("consola-juego").textContent =
        "🎮 Consola: " + juego.consola;

    document.getElementById("anio-juego").textContent =
        "📅 Año: " + juego.anio;

    document.getElementById("descripcion-juego").textContent =
        juego.descripcion;

    buscadorPokedex.value = "";

    mostrarPokedex(juego.pokedex);

    document.getElementById("sin-pokemon").hidden = true;

    document.getElementById("mensaje-juego").hidden = true;

    window.scrollTo(0, 0);
}


// =====================================
// PULSAR TARJETAS
// =====================================

tarjetas.forEach(function(tarjeta) {

    tarjeta.addEventListener("click", function() {

        const id = tarjeta.dataset.juego;

        mostrarJuego(id);

    });

});


// =====================================
// VOLVER A LA COLECCION
// =====================================

document.getElementById("volver").addEventListener(
    "click",
    function() {

        paginaJuego.hidden = true;
        inicio.hidden = false;

        juegoActualId = null;

        window.scrollTo(0, 0);

    }
);


// =====================================
// MOSTRAR POKEDEX
// =====================================

function mostrarPokedex(pokemon) {

    listaPokedex.innerHTML = "";

    pokemon.forEach(function(p) {

        const ficha = document.createElement("div");

        ficha.className = "pokemon";

        const numero = document.createElement("p");

        numero.textContent =
            "#" + String(p.numero).padStart(3, "0");

        const nombre = document.createElement("h3");

        nombre.textContent = p.nombre;

        const tipo = document.createElement("p");

        tipo.textContent = "Tipo: " + p.tipo;

        ficha.appendChild(numero);
        ficha.appendChild(nombre);
        ficha.appendChild(tipo);

        listaPokedex.appendChild(ficha);

    });

}


// =====================================
// BUSCADOR DE POKEDEX
// =====================================

buscadorPokedex.addEventListener("input", function() {

    const texto = buscadorPokedex.value.toLowerCase();

    const juego = juegosInfo[juegoActualId];

    if (!juego) return;

    const resultados = juego.pokedex.filter(
        function(pokemon) {

            return (
                pokemon.nombre.toLowerCase().includes(texto) ||
                pokemon.tipo.toLowerCase().includes(texto) ||
                String(pokemon.numero).includes(texto)
            );

        }
    );

    mostrarPokedex(resultados);

    document.getElementById("sin-pokemon").hidden =
        resultados.length !== 0;

});


// =====================================
// BUSCADOR DE JUEGOS
// =====================================

buscador.addEventListener("input", function() {

    const texto = buscador.value.toLowerCase();

    let encontrados = 0;

    tarjetas.forEach(function(tarjeta) {

        const nombre = tarjeta.textContent.toLowerCase();

        if (nombre.includes(texto)) {

            tarjeta.style.display = "";
            encontrados++;

        } else {

            tarjeta.style.display = "none";

        }

    });

    document.getElementById("sin-resultados").hidden =
        encontrados !== 0;

});


// =====================================
// ZONA DE JUEGO
// =====================================

document.getElementById("preparar-juego")
    .addEventListener("click", function() {

        const mensaje =
            document.getElementById("mensaje-juego");

        mensaje.hidden = !mensaje.hidden;

    });


// =====================================
// PERFIL DE ENTRENADOR
// =====================================

const botonPerfil =
    document.getElementById("guardar-perfil");

botonPerfil.addEventListener("click", function() {

    const nombre = document.getElementById(
        "nombre-entrenador"
    ).value.trim();

    const favorito = document.getElementById(
        "pokemon-favorito"
    ).value;

    const resultado = document.getElementById(
        "perfil-resultado"
    );

    if (nombre === "") {

        resultado.textContent =
            "Escribe un nombre de entrenador.";

        return;

    }

    resultado.textContent =
        "¡Bienvenido, " + nombre +
        "! Tu Pokémon favorito es " + favorito + ".";

});


// =====================================
// BOTONES DE FAVORITOS
// =====================================

document.querySelectorAll(".favorito").forEach(
    function(boton) {

        boton.addEventListener("click", function(event) {

            event.stopPropagation();

            boton.classList.toggle("activo");

            if (boton.classList.contains("activo")) {

                boton.textContent = "★ Favorito";

            } else {

                boton.textContent = "☆ Favorito";

            }

        });

    }
);
