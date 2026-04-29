<script setup>
/**
 * @summary Presentation component that displays a single President card.
 * @author Gabriel [Apellido]
 */

import { useI18n } from 'vue-i18n';
import { toRefs } from 'vue';
import { President } from '../../domain/model/president.entity.js';

const { t } = useI18n();

const props = defineProps({
    president: { type: President, required: true },
});
const { president } = toRefs(props);

const PLACEHOLDER = 'https://placehold.co/400x300?text=No+Photo';

/**
 * Opens the biography page in a new browser tab.
 */
function openBiography() {
    window.open(president.value.getBiographyUrl(), '_blank');
}
</script>

<template>
    <pv-card
        class="h-full"
        :aria-label="`President ${president.name}`"
    >
        <template #header>
            <img
                :src="president.photoUrl || PLACEHOLDER"
                :alt="`Photo of ${president.name}`"
                class="president-photo"
                @error="$event.target.src = PLACEHOLDER"
            />
        </template>

        <template #title>
            <span aria-label="President name">{{ president.name }}</span>
        </template>

        <template #subtitle>
            <span aria-label="Ordinal">{{ president.getOrdinal() }} President</span><br/>
            <span aria-label="Years in office">{{ president.yearsInOffice }}</span>
        </template>

        <template #content>
            <p>
                <strong>{{ t('presidents.vicepresidents') }}:</strong>
                {{ president.vicepresidents.length ? president.vicepresidents.join(', ') : 'N/A' }}
            </p>
        </template>

        <template #footer>
            <pv-button
                :label="t('presidents.seeBiography')"
                icon="pi pi-external-link"
                aria-label="`See biography of ${president.name}`"
                @click="openBiography"
            />
        </template>
    </pv-card>
</template>

<style scoped>
.president-photo {
    width: 100%;
    height: 220px;
    object-fit: cover;
}
</style>
