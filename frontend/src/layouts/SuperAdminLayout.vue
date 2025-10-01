<!-- frontend/src/layouts/SuperAdminLayout.vue -->
<template>
  <div class="super-admin-layout">
    <SidebarSuperAdmin /> <!-- Componente da barra lateral exclusiva do SUPER_ADMIN -->
    <div class="main-content">
      <header>
        <h1>SUPER ADMIN DASHBOARD</h1>
        <div class="header-actions">
          <button class="toggle-btn" @click="toggleMode">
            {{ darkMode ? '☀️' : '🌙' }}
          </button>
          <button class="logout-btn" @click="logout">Sair</button>
        </div>
      </header>
      <main>
        <slot></slot> <!-- Conteúdo específico de cada página do SUPER_ADMIN -->
      </main>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SidebarSuperAdmin from '../components/SidebarSuperAdmin.vue'

export default {
  name: 'SuperAdminLayout',
  components: { SidebarSuperAdmin },
  setup() {
    const darkMode = ref(true)
    const router = useRouter()

    const toggleMode = () => {
      darkMode.value = !darkMode.value
      document.body.classList.toggle('light')
    }

    const logout = () => {
      localStorage.removeItem('token')
      router.push('/login')
    }

    return { darkMode, toggleMode, logout }
  }
}
</script>

<style scoped>
.super-admin-layout {
  display: flex;
  height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background-color: #0d124a;
  color: white;
  border-bottom: 1px solid #444;
}

header h1 {
  font-size: 24px;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.toggle-btn,
.logout-btn {
  background: #141b5a;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s, transform 0.2s;
}

.toggle-btn:hover,
.logout-btn:hover {
  transform: scale(1.05);
}

.logout-btn {
  background: crimson;
}

.logout-btn:hover {
  background: darkred;
}

body.light header {
  background: #f4f4f4;
  color: #222;
}

body.light .toggle-btn {
  background: #ddd;
  color: #222;
}
</style>
