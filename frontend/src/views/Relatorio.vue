<template>
  <AdminEscolaLayout>
    <div class="relatorio-page">
      <h1>Relatórios</h1>

      <!-- Filtros -->
      <div class="filtros">
        <label>Tipo de Relatório:</label>
        <select v-model="tipoRelatorio">
          <option value="vendas">Vendas</option>
          <option value="alunos">Alunos</option>
          <option value="mensalidades">Mensalidades</option>
        </select>

        <label>Data Inicial:</label>
        <input type="date" v-model="dataInicial" />

        <label>Data Final:</label>
        <input type="date" v-model="dataFinal" />

        <button @click="gerarRelatorio">Gerar Relatório</button>
      </div>

      <!-- Tabela -->
      <Table :data="dadosRelatorio" :columns="colunas" />
    </div>
  </AdminEscolaLayout>
</template>

<script>
import AdminEscolaLayout from '../layouts/AdminEscolaLayout.vue'
import Table from '../components/Table.vue'
import { ref } from 'vue'

export default {
  name: 'Relatorio',
  components: { AdminEscolaLayout, Table },
  setup() {
    const tipoRelatorio = ref('vendas')
    const dataInicial = ref('')
    const dataFinal = ref('')
    const dadosRelatorio = ref([])
    const colunas = ref([])

    // Dados simulados
    const dadosVendas = [
      { cliente: 'Maria Silva', produto: 'Uniforme Ballet', valor: 120, data: '2025-10-01' },
      { cliente: 'João Santos', produto: 'Sapatilha Jazz', valor: 80, data: '2025-10-03' }
    ]
    const dadosAlunos = [
      { nome: 'Maria Silva', cpf: '123.456.789-00', modalidade: 'Ballet', matricula: '2025-01' },
      { nome: 'João Santos', cpf: '987.654.321-00', modalidade: 'Jazz', matricula: '2025-02' }
    ]
    const dadosMensalidades = [
      { aluno: 'Maria Silva', valor: 200, vencimento: '2025-10-10', status: 'Pago' },
      { aluno: 'João Santos', valor: 180, vencimento: '2025-10-10', status: 'Pendente' }
    ]

    function gerarRelatorio() {
      switch (tipoRelatorio.value) {
        case 'vendas':
          dadosRelatorio.value = dadosVendas
          colunas.value = ['Cliente', 'Produto', 'Valor', 'Data']
          break
        case 'alunos':
          dadosRelatorio.value = dadosAlunos
          colunas.value = ['Nome', 'CPF', 'Modalidade', 'Matrícula']
          break
        case 'mensalidades':
          dadosRelatorio.value = dadosMensalidades
          colunas.value = ['Aluno', 'Valor', 'Vencimento', 'Status']
          break
      }
    }

    return { tipoRelatorio, dataInicial, dataFinal, dadosRelatorio, colunas, gerarRelatorio }
  }
}
</script>

<style scoped>
.relatorio-page {
  padding: 20px;
}

.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
  align-items: center;
}

.filtros label {
  font-weight: bold;
}

.filtros input,
.filtros select {
  padding: 5px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.filtros button {
  padding: 8px 16px;
  background-color: dodgerblue;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.filtros button:hover {
  background-color: #1a75d1;
}
</style>
