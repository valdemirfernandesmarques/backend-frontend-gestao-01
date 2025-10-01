<template>
  <AdminEscolaLayout>
    <div class="escola-page">
      <h1>Gerenciar Escolas</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Escola</button>

      <!-- Tabela de escolas -->
      <Table :data="escolas" :columns="columns" @edit="editEscola" @delete="deleteEscola" />

      <!-- Modal para adicionar/editar escola -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Escola' : 'Adicionar Escola' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Nome:</label>
            <input v-model="form.nome" placeholder="Nome da escola" required />
          </div>
          <div>
            <label>E-mail:</label>
            <input type="email" v-model="form.email" placeholder="E-mail da escola" required />
          </div>
          <div>
            <label>CPF/CNPJ:</label>
            <input v-model="form.cpfCnpj" placeholder="CPF ou CNPJ" required />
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
import axios from 'axios'
import { ref, onMounted } from 'vue'

export default {
  name: 'Escola',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const escolas = ref([])
    const columns = ['Nome', 'E-mail', 'CPF/CNPJ']
    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', email: '', cpfCnpj: '' })

    const token = localStorage.getItem('token')
    const config = { headers: { Authorization: `Bearer ${token}` } }

    // Carregar escolas do backend
    const loadEscolas = async () => {
      try {
        const response = await axios.get('http://localhost:3000/escolas', config)
        escolas.value = response.data
      } catch (err) {
        console.error('Erro ao carregar escolas:', err)
      }
    }

    // Abrir modal para adicionar
    const openModal = () => {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', email: '', cpfCnpj: '' }
    }

    // Abrir modal para editar
    const editEscola = (escola) => {
      isModalOpen.value = true
      editMode.value = true
      form.value = { ...escola }
    }

    const closeModal = () => {
      isModalOpen.value = false
    }

    // Salvar ou atualizar escola
    const submitForm = async () => {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/escolas/${form.value.id}`, form.value, config)
        } else {
          await axios.post('http://localhost:3000/escolas', form.value, config)
        }
        await loadEscolas()
        closeModal()
      } catch (err) {
        console.error('Erro ao salvar escola:', err)
      }
    }

    // Deletar escola
    const deleteEscola = async (escola) => {
      if (!confirm(`Deseja realmente excluir a escola ${escola.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/escolas/${escola.id}`, config)
        await loadEscolas()
      } catch (err) {
        console.error('Erro ao deletar escola:', err)
      }
    }

    onMounted(loadEscolas)

    return {
      escolas,
      columns,
      isModalOpen,
      editMode,
      form,
      openModal,
      closeModal,
      submitForm,
      editEscola,
      deleteEscola
    }
  }
}
</script>

<style scoped>
.escola-page {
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
