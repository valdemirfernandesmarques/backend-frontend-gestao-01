<template>
  <aside class="sidebar">
    <div class="logo">
      <h2>SGD</h2>
    </div>
    <nav>
      <ul>
        <!-- Menus SUPER_ADMIN -->
        <li v-if="role === 'SUPER_ADMIN'">
          <router-link to="/super/isencao-taxa">Isenção de Taxa</router-link>
        </li>

        <!-- Menus ADMIN_ESCOLA -->
        <template v-if="role === 'ADMIN_ESCOLA'">
          <li><router-link to="/escola">Escola</router-link></li>
          <li><router-link to="/escola/alunos">Alunos</router-link></li>
          <li><router-link to="/escola/professor">Professor</router-link></li>
          <li><router-link to="/escola/turma">Turma</router-link></li>
          <li><router-link to="/escola/professor-modalidade">Professor/Modalidade</router-link></li>
          <li><router-link to="/escola/matricula">Matrícula</router-link></li>
          <li><router-link to="/escola/mensalidade">Mensalidade</router-link></li>
          <li><router-link to="/escola/modalidade">Modalidade</router-link></li>
          <li><router-link to="/escola/pagamentos">Pagamentos</router-link></li>
          <li><router-link to="/escola/produtos">Produtos</router-link></li>
          <li><router-link to="/escola/venda">Venda</router-link></li>
          <li><router-link to="/escola/venda-item">Itens de Venda</router-link></li>
          <li><router-link to="/escola/relatorio">Relatórios</router-link></li>
          <li><router-link to="/escola/estoque">Estoque</router-link></li>
          <li><router-link to="/escola/funcionarios">Funcionários</router-link></li>
          <li><router-link to="/escola/comissao">Comissões</router-link></li>
        </template>
      </ul>
    </nav>
  </aside>
</template>

<script>
export default {
  name: "Sidebar",
  data() {
    return {
      role: localStorage.getItem("role") || ""
    }
  }
}
</script>

<style scoped>
.sidebar {
  width: 220px;
  background-color: #0d124a;
  color: white;
  height: 100vh;
  padding: 20px;
}

.logo {
  text-align: center;
  margin-bottom: 30px;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav li {
  margin-bottom: 15px;
}

nav a {
  color: white;
  text-decoration: none;
}

nav a:hover {
  color: dodgerblue;
}
</style>
