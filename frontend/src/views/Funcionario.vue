<!-- frontend/src/views/Funcionarios.vue -->
<template>
  <AdminEscolaLayout>
    <div class="funcionarios-page">
      <h1>Gestão de Funcionários</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Funcionário</button>

      <!-- Tabela de funcionários -->
      <Table :data="funcionarios" :columns="columns" @edit="editFuncionario" @delete="deleteFuncionario" />

      <!-- Modal para adicionar/editar funcionário -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Funcionário' : 'Adicionar Funcionário' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Nome:</label>
            <input v-model="form.nome" required />
          </div>
          <div>
            <label>Email:</label>
            <input type="email" v-model="form.email" required />
          </div>
          <div>
            <label>Função:</label>
            <input v-model="form.funcao" required />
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
import { ref, onMounted } from 'vue'
import axios from 'axios'

export default {
  name: 'Funcionarios',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const funcionarios = ref([])
    const columns = ['Nome', 'Email', 'Função']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', email: '', funcao: '' })

    const token = localStorage.getItem('token')
    const config = { headers: { Authorization: `Bearer ${token}` } }

    // Carregar funcionários
    const fetchFuncionarios = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/funcionarios', config)
        funcionarios.value = response.data
      } catch (err) {
        console.error('Erro ao buscar funcionários:', err)
      }
    }

    // Abrir modal
    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', email: '', funcao: '' }
    }

    // Fechar modal
    function closeModal() {
      isModalOpen.value = false
    }

    // Editar funcionário
    function editFuncionario(func) {
      editMode.value = true
      isModalOpen.value = true
      form.value = { ...func }
    }

    // Excluir funcionário
    const deleteFuncionario = async (func) => {
      if (!confirm(`Deseja realmente excluir ${func.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/funcionarios/${func.id}`, config)
        fetchFuncionarios()
      } catch (err) {
        console.error('Erro ao deletar funcionário:', err)
      }
    }

    // Submeter formulário
    const submitForm = async () => {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/funcionarios/${form.value.id}`, form.value, config)
        } else {
          await axios.post('http://localhost:3000/api/funcionarios', form.value, config)
        }
        closeModal()
        fetchFuncionarios()
      } catch (err) {
        console.error('Erro ao salvar funcionário:', err)
      }
    }

    onMounted(() => fetchFuncionarios())

    return {
      funcionarios,
      columns,
      isModalOpen,
      editMode,
      form,
      openModal,
      closeModal,
      submitForm,
      editFuncionario,
      deleteFuncionario
    }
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
  background-color: steelblue;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #1c5d99;
}
</style>
