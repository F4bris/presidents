/**
 * @summary Maps raw API resources into President domain entities.
 * @author Gabriel [Apellido]
 */

import { President } from '../domain/model/president.entity.js';

/**
 * @typedef {Object} PresidentResource
 * @property {number} [id]
 * @property {string} [name]
 * @property {string} [tookOffice]
 * @property {string} [leftOffice]
 * @property {string[]} [vicepresidents]
 * @property {Object} [photo]
 * @property {string} [photo.url]
 */

/**
 * Assembler that converts raw API resources into President domain entities.
 */
export class PresidentAssembler {
    /**
     * Maps a single raw resource to a President entity.
     *
     * @param {PresidentResource} resource - Raw object from API.
     * @returns {President}
     */
    static toEntityFromResource(resource) {
        return new President({
            id:             resource.id ?? 0,
            name:           resource.name ?? '',
            tookOffice:     resource.tookOffice ?? '',
            leftOffice:     resource.leftOffice ?? '',
            vicepresidents: (resource.vicepresidents ?? []).map(vp =>
                typeof vp === 'string' ? vp : vp.name ?? ''
            ),
            photoUrl:       resource.photo?.url ?? '',
        });
    }

    /**
     * Maps an Axios response containing a list of president resources.
     *
     * @param {import('axios').AxiosResponse<PresidentResource[]>} response
     * @returns {President[]}
     */
    static toEntitiesFromResponse(response) {
        if (!Array.isArray(response.data)) return [];
        return response.data.map(resource => this.toEntityFromResource(resource));
    }
}
