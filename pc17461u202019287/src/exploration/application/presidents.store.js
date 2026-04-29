/**
 * @summary Application-layer state container for US Presidents data.
 * @author Gabriel [Apellido]
 */

import { reactive } from 'vue';
import { PresidentsApi } from '../infrastructure/presidents-api.js';
import { PresidentAssembler } from '../infrastructure/president.assembler.js';

const presidentsApi = new PresidentsApi();

/**
 * Reactive store that orchestrates president data loading and state management.
 */
export const presidentsStore = reactive({
    /** @type {import('../domain/model/president.entity.js').President[]} */
    presidents: [],

    /** @type {boolean} */
    loading: false,

    /** @type {string|null} */
    error: null,

    /**
     * Loads all presidents from the API and maps them to domain entities.
     *
     * @returns {void}
     */
    loadPresidents() {
        this.loading = true;
        this.error   = null;
        presidentsApi.getAll()
            .then(response => {
                this.presidents = PresidentAssembler.toEntitiesFromResponse(response);
            })
            .catch(err => {
                console.error('Failed to load presidents:', err);
                this.error      = err.message;
                this.presidents = [];
            })
            .finally(() => {
                this.loading = false;
            });
    },
});
