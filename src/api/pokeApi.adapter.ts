export interface HttpAdapter {
    get<T>(url: string): Promise<T>;
}

export class FetchAdapter implements HttpAdapter {
    async get<T>(url: string): Promise<T> {
        const response = await fetch(url);
        const data: T = await response.json();
        return data;
    }
}