/**
 * @summary Domain entity representing a US President.
 * @author Gabriel [Apellido]
 */

/**
 * @typedef {Object} PresidentProps
 * @property {number} [id]
 * @property {string} [name]
 * @property {string} [tookOffice]
 * @property {string} [leftOffice]
 * @property {string[]} [vicepresidents]
 * @property {string} [photoUrl]
 */

/**
 * Domain entity representing a US President.
 *
 * @property {number} id - Unique identifier.
 * @property {string} name - Full name of the president.
 * @property {string} tookOffice - Year the president took office.
 * @property {string} leftOffice - Year the president left office.
 * @property {string} yearsInOffice - Formatted years in office string.
 * @property {string[]} vicepresidents - List of vice presidents.
 * @property {string} photoUrl - URL to the president's photo.
 */
export class President {
    /**
     * @param {PresidentProps} [props]
     */
    constructor({ id = 0, name = '', tookOffice = '', leftOffice = '', vicepresidents = [], photoUrl = '' } = {}) {
        this.id = id;
        this.name = name;
        this.tookOffice = tookOffice;
        this.leftOffice = leftOffice;
        this.yearsInOffice = `${tookOffice} - ${leftOffice || 'Present'}`;
        this.vicepresidents = vicepresidents;
        this.photoUrl = photoUrl;
    }

    /**
     * Returns the ordinal string (e.g. "1st", "2nd", "3rd").
     *
     * @returns {string}
     */
    getOrdinal() {
        const suffixes = ['th', 'st', 'nd', 'rd'];
        const v = this.id % 100;
        return this.id + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
    }

    /**
     * Converts the president's name to kebab-case for biography URL.
     *
     * @returns {string}
     */
    toKebabName() {
        return this.name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-');
    }

    /**
     * Returns the full biography URL for the White House Historical Association.
     *
     * @returns {string}
     */
    getBiographyUrl() {
        return `https://www.whitehousehistory.org/bios/${this.toKebabName()}`;
    }
}
