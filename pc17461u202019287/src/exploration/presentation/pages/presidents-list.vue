<script setup>
/**
 * @summary Presentation component that renders the full list of US Presidents.
 * @author Gabriel [Apellido]
 */

import { computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { presidentsStore } from '../../application/presidents.store.js';
import PresidentCard from '../components/president-card.vue';

const { t } = useI18n();

const presidents = computed(() => presidentsStore.presidents);
const loading    = computed(() => presidentsStore.loading);
const error      = computed(() => presidentsStore.error);

onMounted(() => {
    presidentsStore.loadPresidents();
});
</script>

<template>
    <main class="p-4" aria-label="US Presidents list">
        <h1 class="text-center mb-4">{{ t('presidents.title') }}</h1>

        <div v-if="loading" class="flex justify-content-center p-6" aria-live="polite">
            <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i>
        </div>

        <div v-else-if="error" class="p-4 text-center text-red-500" aria-live="assertive">
            <p>{{ error }}</p>
        </div>

        <div v-else class="grid">
            <div
                v-for="president in presidents"
                :key="president.id"
                class="col-12 md:col-6 lg:col-3 p-2"
            >
                <president-card :president="president" />
            </div>
        </div>
    </main>
</template>

<style scoped>
</style>
