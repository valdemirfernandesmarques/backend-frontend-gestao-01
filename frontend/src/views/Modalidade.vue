<!-- frontend/src/views/Modalidade.vue -->
<template>
  <AdminEscolaLayout>
    <div class="modalidade-page">
      <h1>Gerenciar Modalidades</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Modalidade</button>

      <!-- Tabela de modalidades -->
      <Table 
        :data="modalidades" 
        :columns="columns" 
        @edit="editModalidade" 
        @delete="deleteModalidade"
      />

      <!-- Modal para adicionar/editar modalidade -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Modalidade' : 'Adicionar Modalidade' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Nome:</label>
            <input v-model="form.nome" required />
          </div>
          <div>
            <label>Descrição:</label>
            <input v-model="form.descricao" />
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
  name: 'Modalidade',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const modalidades = ref([])
    const columns = ['Nome', 'Descrição']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', descricao: '' })

    const token = localStorage.getItem('token')
    const config = { headers: { Authorization: `Bearer ${token}` } }

    // Carregar modalidades
    const fetchModalidades = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/modalidades', config)
        modalidades.value = response.data
      } catch (err) {
        console.error('Erro ao buscar modalidades:', err)
      }
    }

    // Abrir modal
    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', descricao: '' }
    }

    // Fechar modal
    function closeModal() {
      isModalOpen.value = false
    }

    // Editar modalidade
    function editModalidade(modalidade) {
      editMode.value = true
      isModalOpen.value = true
      form.value = { ...modalidade }
    }

    // Deletar modalidade
    const deleteModalidade = async (modalidade) => {
      if (!confirm(`Deseja realmente excluir a modalidade ${modalidade.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/modalidades/${modalidade.id}`, config)
        fetchModalidades()
      } catch (err) {
        console.error('Erro ao deletar modalidade:', err)
      }
    }

    // Submeter formulário
    const submitForm = async () => {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/modalidades/${form.value.id}`, form.value, config)
        } else {
          await axios.post('http://localhost:3000/api/modalidades', form.value, config)
        }
        closeModal()
        fetchModalidades()
      } catch (err) {
        console.error('Erro ao salvar modalidade:', err)
      }
    }

    onMounted(() => fetchModalidades())

    return {
      modalidades,
      columns,
      isModalOpen,
      editMode,
      form,
      openModal,
      closeModal,
      submitForm,
      editModalidade,
      deleteModalidade
    }
  }
}
</script>

<style scoped>
.modalidade-page {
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
