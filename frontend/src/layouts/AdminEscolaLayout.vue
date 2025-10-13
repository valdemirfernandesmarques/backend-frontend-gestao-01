<template>
  <div class="dashboard-container">
    <nav class="sidebar">
      <div class="sidebar-header">
        <h1>Gestão <span>em</span> Dança</h1>
      </div>
      <ul class="menu">
        <li :class="{ active: $route.path === '/escola' }">
          <router-link to="/escola"><i class="fas fa-tachometer-alt"></i> Dashboard</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/alunos') }">
          <router-link to="/escola/alunos"><i class="fas fa-users"></i> Alunos</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/turmas') }">
          <router-link to="/escola/turmas"><i class="fas fa-calendar-alt"></i> Turmas e Agenda</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/matriculas') }">
          <router-link to="/escola/matriculas"><i class="fas fa-user-plus"></i> Matrículas</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/professores') }">
          <router-link to="/escola/professores"><i class="fas fa-chalkboard-teacher"></i> Professores</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/funcionarios') }">
          <router-link to="/escola/funcionarios"><i class="fas fa-users-cog"></i> Funcionários</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/modalidades') }">
          <router-link to="/escola/modalidades"><i class="fas fa-palette"></i> Modalidades</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/escola/pagamentos') }">
          <router-link to="/escola/pagamentos"><i class="fas fa-hand-holding-dollar"></i> Financeiro</router-link>
        </li>
      </ul>
      <div class="sidebar-footer">
        <router-link to="#"><i class="fas fa-cog"></i> Configurações</router-link>
        <a href="#" @click.prevent="logout"><i class="fas fa-sign-out-alt"></i> Sair</a>
      </div>
    </nav>
    <main class="main-content">
      <header class="main-header">
        <h2>Seja bem-vinda, {{ userName }}!</h2>
        <div class="user-profile">
          <img src="https://i.pravatar.cc/40" alt="Foto do Usuário" />
        </div>
      </header>
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
const userName = ref('Ana');
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  router.push('/login');
};
</script>