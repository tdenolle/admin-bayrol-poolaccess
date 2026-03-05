<script setup>
import { ref, onMounted } from 'vue'
import { listUpdates, deleteUpdate } from '../services/api'

const updates = ref([])
const loading = ref(false)
const error = ref(null)
const deleteDialog = ref(false)
const deletingSerial = ref('')
const snackbar = ref(false)
const snackbarMsg = ref('')

const headers = [
  { title: 'Numéro de série', key: 'serial' },
  { title: 'Version', key: 'version' },
  { title: 'Dernier accès', key: 'last_access', sortable: true },
  { title: 'IP', key: 'remote_ip' },
  { title: 'Actions', key: 'actions', sortable: false },
]

async function load() {
  loading.value = true
  error.value = null
  try {
    updates.value = await listUpdates()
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
    const res = await deleteUpdate(deletingSerial.value)
    snackbarMsg.value = `Entrée supprimée pour ${res.deleted_serial}`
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
      <h2 class="text-h5">Mises à jour</h2>
      <v-spacer />
      <v-btn color="primary" prepend-icon="mdi-refresh" @click="load" :loading="loading">
        Actualiser
      </v-btn>
    </div>

    <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = null">
      {{ error }}
    </v-alert>

    <v-data-table
      :headers="headers"
      :items="updates"
      :loading="loading"
      items-per-page="20"
      class="elevation-1"
    >
      <template #item.last_access="{ item }">
        {{ item.last_access ? new Date(item.last_access).toLocaleString('fr-FR') : '—' }}
      </template>
      <template #item.actions="{ item }">
        <v-btn
          icon="mdi-delete-outline"
          size="small"
          color="error"
          variant="text"
          :title="`Supprimer l'entrée de ${item.serial}`"
          @click="askDelete(item.serial)"
        />
      </template>
      <template #no-data>
        <span class="text-medium-emphasis">Aucune mise à jour enregistrée.</span>
      </template>
    </v-data-table>

    <!-- Confirm delete dialog -->
    <v-dialog v-model="deleteDialog" max-width="420">
      <v-card>
        <v-card-title class="text-h6">Confirmer la suppression</v-card-title>
        <v-card-text>
          Supprimer l'entrée de mise à jour pour le numéro de série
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
