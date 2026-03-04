export interface PokemonListResponse {
    count:    number;
    next:     string;
    previous: null;
    results:  PokemonResult[];
}

export interface PokemonResult {
    name: string;
    url:  string;
}

export interface Pokemon {
    id:      number;
    name:    string;
    sprites: Sprites;
    types:   TypeElement[];
}

export interface Sprites {
    front_default: string;
    other?: {
        'official-artwork'?: {
            front_default?: string;
        }
    }
}

export interface TypeElement {
    type: Type;
}

export interface Type {
    name: string;
}