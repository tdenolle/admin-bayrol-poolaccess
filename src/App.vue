<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ApiKeyDialog from './components/ApiKeyDialog.vue'

const router = useRouter()
const drawer = ref(true)
const apiKeyDialog = ref(false)

const navItems = [
  { title: 'Erreurs', icon: 'mdi-alert-circle-outline', to: '/errors' },
  { title: 'Mises à jour', icon: 'mdi-update', to: '/updates' },
  { title: 'Version', icon: 'mdi-information-outline', to: '/version' },
]
</script>

<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" permanent>
      <v-list-item
        prepend-icon="mdi-pool"
        title="Bayrol Admin"
        nav
      >
        <template #append>
          <v-btn
            variant="text"
            icon="mdi-key-variant"
            @click="apiKeyDialog = true"
            title="Configurer la clé API"
          />
        </template>
      </v-list-item>

      <v-divider />

      <v-list density="compact" nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
          rounded="lg"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-app-bar-title>Bayrol Pool Access — Admin</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <router-view />
      </v-container>
    </v-main>

    <ApiKeyDialog v-model="apiKeyDialog" />
  </v-app>
</template>

<style>
html, body { margin: 0; padding: 0; }
</style>
