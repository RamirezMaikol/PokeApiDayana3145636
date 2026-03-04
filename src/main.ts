import './style.css';
import { FetchAdapter } from './api/pokeApi.adapter';
import { getPokemonList, getPokemonDetails } from './api/getpokemon';
import { checkIfDiscovered, toggleDiscovery } from './logic/pokemonlogic';

const http = new FetchAdapter();
const app = document.querySelector<HTMLDivElement>('#app')!;

const draw = async () => {
    app.innerHTML = `
        <h1>PokeAPI - SENA</h1>
        <p>Haz clic para "buscar" y descubrir al Pokémon</p>
        <div class="pokemon-grid"></div>
    `;
    const grid = document.querySelector('.pokemon-grid')!;

    try {
        const listResponse = await getPokemonList(http, 20);

        for (const p of listResponse.results) {
            const data = await getPokemonDetails(http, p.url);

            // REQUISITO 3: Destructuring obligatorio
            const { name, id, sprites, types } = data;

            const isFound = checkIfDiscovered(id);

            // REQUISITO 1: Imagen + Descripción
            const imageUrl = sprites.other?.['official-artwork']?.front_default 
                || sprites.front_default;
            const description = types.map(t => t.type.name).join(', ');

            const card = document.createElement('div');

            // REQUISITO 2: Clase gray para no descubierto
            card.className = `card ${isFound ? 'color' : 'gray'}`;

            card.innerHTML = `
                <img src="${imageUrl}" alt="${name}">
                <div class="info">
                    <h3>${isFound ? name.toUpperCase() : '???'}</h3>
                    <p class="description">
                        ${isFound ? 'Tipos: ' + description : 'Bloqueado'}
                    </p>
                    <span class="number">#${id}</span>
                </div>
            `;

            card.onclick = () => {
                toggleDiscovery(id);
                draw();
            };

            grid.appendChild(card);
        }
    } catch (error) {
        console.error("Error cargando datos:", error);
    }
}

draw();