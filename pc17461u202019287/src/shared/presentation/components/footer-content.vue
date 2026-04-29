<script setup>
/**
 * @summary Footer component showing copyright and developer information.
 * @author Gabriel [Apellido]
 */
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>

<template>
    <footer class="grid bg-primary mt-4 align-content-start" aria-label="Page footer">
        <div class="col-12 ml-3 align-items-center justify-content-center">
            <p>{{ t('footer.copyright') }}</p>
        </div>
        <div class="col-12 ml-3 align-items-center justify-content-center">
            <p>{{ t('footer.developedBy') }} u202019287 - Gabriel [Apellido]</p>
        </div>
    </footer>
</template>

<style scoped>
</style>