import type { HttpAdapter } from './pokeApi.adapter';
import type { Pokemon, PokemonListResponse } from '../interfaces/pokemon-response.interface';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export const getPokemonList = async (
    http: HttpAdapter,
    limit: number = 20
): Promise<PokemonListResponse> => {
    const data = await http.get<PokemonListResponse>(`${BASE_URL}?limit=${limit}`);
    return data;
}

export const getPokemonDetails = async (
    http: HttpAdapter,
    url: string
): Promise<Pokemon> => {
    const data = await http.get<Pokemon>(url);
    return data;
}