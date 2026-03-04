const discoveredPokemons = new Set<number>();

export const toggleDiscovery = (id: number): void => {
    if (discoveredPokemons.has(id)) {
        discoveredPokemons.delete(id);
    } else {
        discoveredPokemons.add(id);
    }
}

export const checkIfDiscovered = (id: number): boolean => {
    return discoveredPokemons.has(id);
}