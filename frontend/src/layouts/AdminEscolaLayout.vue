<!-- frontend/src/layouts/AdminEscolaLayout.vue -->
<template>
  <div class="admin-escola-layout">
    <Sidebar /> <!-- Componente da barra lateral -->
    <div class="main-content">
      <header>
        <h1>ADMIN_ESCOLA DASHBOARD</h1>
        <div class="header-actions">
          <button class="toggle-btn" @click="toggleMode">
            {{ darkMode ? '☀️' : '🌙' }}
          </button>
          <button class="logout-btn" @click="logout">Sair</button>
        </div>
      </header>
      <main>
        <slot></slot> <!-- Aqui vão os conteúdos específicos da página -->
      </main>
    </div>
  </div>
</template>

<script>
import Sidebar from '../components/Sidebar.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'AdminEscolaLayout',
  components: { Sidebar },
  setup() {
    const darkMode = ref(true)
    const router = useRouter()

    const toggleMode = () => {
      darkMode.value = !darkMode.value
      document.body.classList.toggle('light')
    }

    const logout = () => {
      // Remove token de autenticação
      localStorage.removeItem('token')
      // Redireciona para Login
      router.push('/login')
    }

    return { darkMode, toggleMode, logout }
  }
}
</script>

<style scoped>
.admin-escola-layout {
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
  background: #1f2a7a;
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
