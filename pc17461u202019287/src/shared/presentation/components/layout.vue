<script setup>
import LanguageSwitcher from './language-switcher.vue';
import FooterContent    from './footer-content.vue';
import PresidentsList   from '../../../exploration/presentation/pages/presidents-list.vue';
import { LogoDevApi }   from '../../infrastructure/logo-dev-api.js';  // ← importar

const INSTITUTION_NAME = 'The White House Historical Association';
const INSTITUTION_URL  = 'https://www.whitehousehistory.org';

// Usar LogoDevApi igual que el catch-up
const logoApi = new LogoDevApi();
const LOGO_URL = logoApi.getUrlToLogo(INSTITUTION_URL);  // ← genera la URL
</script>

<template>
  <div class="flex flex-column min-h-screen">
    <pv-toolbar aria-label="Main navigation toolbar">
      <template #start>
        <img
            :src="LOGO_URL"
            :alt="`${INSTITUTION_NAME} logo`"
            height="40"
            class="mr-2"
            aria-label="Institution logo"
        />
        <span class="font-bold text-lg">{{ INSTITUTION_NAME }}</span>
      </template>
      <template #end>
        <language-switcher />
      </template>
    </pv-toolbar>

    <div class="flex-1">
      <presidents-list />
    </div>

    <footer-content />
  </div>
</template>