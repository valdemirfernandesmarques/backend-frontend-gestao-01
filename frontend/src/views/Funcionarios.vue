<!-- frontend/src/views/Funcionarios.vue -->
<template>
  <AdminEscolaLayout>
    <div class="funcionarios-page">
      <h1>Gerenciar Funcionários</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Funcionário</button>

      <!-- Tabela de funcionários -->
      <Table :data="funcionarios" :columns="columns" />

      <!-- Modal para adicionar/editar funcionário -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Funcionário' : 'Adicionar Funcionário' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Nome:</label>
            <input v-model="form.nome" required />
          </div>
          <div>
            <label>CPF:</label>
            <input v-model="form.cpf" required />
          </div>
          <div>
            <label>Cargo:</label>
            <input v-model="form.cargo" required />
          </div>
          <div>
            <label>Telefone:</label>
            <input v-model="form.telefone" />
          </div>
          <div>
            <label>Salário:</label>
            <input type="number" v-model="form.salario" />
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
  name: 'Funcionarios',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const funcionarios = ref([
      { nome: 'João Silva', cpf: '111.222.333-44', cargo: 'Recepcionista', telefone: '99999-1111', salario: 2000 },
      { nome: 'Maria Oliveira', cpf: '555.666.777-88', cargo: 'Instrutora', telefone: '98888-2222', salario: 3000 }
    ])

    const columns = ['Nome', 'CPF', 'Cargo', 'Telefone', 'Salário']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ nome: '', cpf: '', cargo: '', telefone: '', salario: 0 })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { nome: '', cpf: '', cargo: '', telefone: '', salario: 0 }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    function submitForm() {
      funcionarios.value.push({ ...form.value })
      closeModal()
    }

    return { funcionarios, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm }
  }
}
</script>

<style scoped>
.funcionarios-page {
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
