<script setup>
import { ref } from 'vue'

const model = defineModel({ default: false })

const apiKey = ref(localStorage.getItem('api_key') || '')

function save() {
  localStorage.setItem('api_key', apiKey.value.trim())
  model.value = false
}
</script>

<template>
  <v-dialog v-model="model" max-width="400">
    <v-card>
      <v-card-title class="text-h6 pa-4">
        <v-icon class="mr-2">mdi-key-variant</v-icon>
        Clé API
      </v-card-title>
      <v-card-text>
        <v-text-field
          v-model="apiKey"
          label="X-API-Key"
          type="password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          autofocus
          @keyup.enter="save"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="model = false">Annuler</v-btn>
        <v-btn color="primary" variant="flat" @click="save">Enregistrer</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
