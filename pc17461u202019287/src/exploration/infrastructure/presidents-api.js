/**
 * @summary Infrastructure adapter for the Presidents API endpoint.
 * @author Gabriel [Apellido]
 */

import axios from 'axios';

const BASE_URL = 'https://api.sampleapis.com/presidents/presidents';

const http = axios.create({ baseURL: BASE_URL });

/**
 * Infrastructure service that communicates with the Presidents API.
 */
export class PresidentsApi {
    /**
     * Fetches the full list of US Presidents.
     *
     * @returns {Promise<import('axios').AxiosResponse<any[]>>}
     */
    getAll() {
        return http.get('/');
    }
}
