<script setup>
import { ref, onMounted } from 'vue'
import { getVersion } from '../services/api'

const version = ref(null)
const loading = ref(false)
const error = ref(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    const data = await getVersion()
    version.value = data.version
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div>
    <h2 class="text-h5 mb-4">Version de l'API</h2>

    <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = null">
      {{ error }}
    </v-alert>

    <v-card max-width="360" :loading="loading">
      <v-card-text class="text-center py-8">
        <v-icon size="64" color="primary" class="mb-4">mdi-package-variant</v-icon>
        <div class="text-h4 font-weight-bold" v-if="version">{{ version }}</div>
        <div class="text-medium-emphasis text-body-2 mt-1">api-bayrol-poolaccess</div>
      </v-card-text>
      <v-card-actions>
        <v-btn variant="text" prepend-icon="mdi-refresh" @click="load" :loading="loading" block>
          Actualiser
        </v-btn>
      </v-card-actions>
    </v-card>
  </div>
</template>
