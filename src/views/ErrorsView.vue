<script setup>
import { ref, onMounted } from 'vue'
import { listErrors, errorsBySerial, deleteErrorsBySerial } from '../services/api'

const errors = ref([])
const loading = ref(false)
const error = ref(null)
const serialFilter = ref('')
const deleteDialog = ref(false)
const deletingSerial = ref('')
const snackbar = ref(false)
const snackbarMsg = ref('')

const headers = [
  { title: 'ID', key: 'id', sortable: true },
  { title: 'Série', key: 'device_serial' },
  { title: 'Code erreur', key: 'error_code' },
  { title: 'Message', key: 'message' },
  { title: 'Date', key: 'created_at' },
  { title: 'Actions', key: 'actions', sortable: false },
]

async function load() {
  loading.value = true
  error.value = null
  try {
    if (serialFilter.value.trim()) {
      errors.value = await errorsBySerial(serialFilter.value.trim())
    } else {
      errors.value = await listErrors()
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

function askDelete(serial) {
  deletingSerial.value = serial
  deleteDialog.value = true
}

async function confirmDelete() {
  try {
    const res = await deleteErrorsBySerial(deletingSerial.value)
    snackbarMsg.value = `${res.deleted_count} erreur(s) supprimée(s) pour ${res.deleted_serial}`
    snackbar.value = true
    deleteDialog.value = false
    load()
  } catch (e) {
    error.value = e.message
    deleteDialog.value = false
  }
}

onMounted(load)
</script>

<template>
  <div>
    <div class="d-flex align-center mb-4 ga-3">
      <h2 class="text-h5">Erreurs</h2>
      <v-spacer />
      <v-text-field
        v-model="serialFilter"
        label="Filtrer par numéro de série"
        prepend-inner-icon="mdi-magnify"
        density="compact"
        hide-details
        clearable
        style="max-width: 280px"
        @keyup.enter="load"
        @click:clear="() => { serialFilter = ''; load() }"
      />
      <v-btn color="primary" prepend-icon="mdi-refresh" @click="load" :loading="loading">
        Actualiser
      </v-btn>
    </div>

    <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = null">
      {{ error }}
    </v-alert>

    <v-data-table
      :headers="headers"
      :items="errors"
      :loading="loading"
      items-per-page="20"
      class="elevation-1"
    >
      <template #item.created_at="{ item }">
        {{ item.created_at ? new Date(item.created_at).toLocaleString('fr-FR') : '—' }}
      </template>
      <template #item.actions="{ item }">
        <v-btn
          icon="mdi-delete-outline"
          size="small"
          color="error"
          variant="text"
          :title="`Supprimer toutes les erreurs de ${item.device_serial}`"
          @click="askDelete(item.device_serial)"
        />
      </template>
      <template #no-data>
        <span class="text-medium-emphasis">Aucune erreur enregistrée.</span>
      </template>
    </v-data-table>

    <!-- Confirm delete dialog -->
    <v-dialog v-model="deleteDialog" max-width="420">
      <v-card>
        <v-card-title class="text-h6">Confirmer la suppression</v-card-title>
        <v-card-text>
          Supprimer toutes les erreurs pour le numéro de série
          <strong>{{ deletingSerial }}</strong> ?
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="deleteDialog = false">Annuler</v-btn>
          <v-btn color="error" variant="flat" @click="confirmDelete">Supprimer</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="success" timeout="3000">
      {{ snackbarMsg }}
    </v-snackbar>
  </div>
</template>
