<!-- frontend/src/views/Matricula.vue -->
<template>
  <AdminEscolaLayout>
    <div class="matricula-page">
      <h1>Gerenciar Matrículas</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Matrícula</button>

      <!-- Tabela de matrículas -->
      <Table :data="matriculas" :columns="columns" />

      <!-- Modal para adicionar/editar matrícula -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Matrícula' : 'Adicionar Matrícula' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Aluno:</label>
            <input v-model="form.aluno" required />
          </div>
          <div>
            <label>Modalidade:</label>
            <input v-model="form.modalidade" required />
          </div>
          <div>
            <label>Data de Início:</label>
            <input type="date" v-model="form.dataInicio" required />
          </div>
          <div>
            <label>Data de Término:</label>
            <input type="date" v-model="form.dataFim" />
          </div>
          <div>
            <label>Mensalidade:</label>
            <input type="number" v-model="form.mensalidade" />
          </div>
          <button type="submit">Salvar</button>
        </form>
      </Modal>
    </div>
  </AdminEscolaLayout>
</template>

<script>
import AdminEscolaLayout from '../layouts/AdminEscolaLayout.vue'
import Table from '../components/Table.vue'
import Modal from '../components/Modal.vue'
import { ref } from 'vue'

export default {
  name: 'Matricula',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const matriculas = ref([
      { aluno: 'Ana Lima', modalidade: 'Ballet', dataInicio: '2025-01-10', dataFim: '2025-12-10', mensalidade: 300 },
      { aluno: 'Carlos Pereira', modalidade: 'Hip Hop', dataInicio: '2025-02-01', dataFim: '2025-12-01', mensalidade: 250 },
    ])

    const columns = ['Aluno', 'Modalidade', 'Data de Início', 'Data de Término', 'Mensalidade']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ aluno: '', modalidade: '', dataInicio: '', dataFim: '', mensalidade: 0 })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { aluno: '', modalidade: '', dataInicio: '', dataFim: '', mensalidade: 0 }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    function submitForm() {
      matriculas.value.push({ ...form.value })
      closeModal()
    }

    return { matriculas, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm }
  }
}
</script>

<style scoped>
.matricula-page {
  padding: 20px;
}

button {
  margin-bottom: 20px;
  padding: 8px 16px;
  background-color: dodgerblue;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #1a75d1;
}
</style>
