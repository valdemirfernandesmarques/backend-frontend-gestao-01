<!-- frontend/src/views/IsencaoTaxa.vue -->
<template>
  <SuperAdminLayout>
    <div class="isencao-page">
      <h1>Gerenciar Isenção de Taxa</h1>

      <!-- Botão para abrir modal -->
      <button @click="openModal">Conceder Isenção</button>

      <!-- Tabela de isenções -->
      <Table 
        :data="isencoes" 
        :columns="columns" 
        @edit="editIsencao" 
        @delete="deleteIsencao" 
      />

      <!-- Modal para cadastrar/editar isenção -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Isenção' : 'Nova Isenção' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Escola:</label>
            <input v-model="form.escola" placeholder="Nome da escola" required />
          </div>
          <div>
            <label>Data de Início:</label>
            <input type="date" v-model="form.dataInicio" required />
          </div>
          <div>
            <label>Data de Fim:</label>
            <input type="date" v-model="form.dataFim" required />
          </div>
          <button type="submit">Salvar</button>
        </form>
      </Modal>
    </div>
  </SuperAdminLayout>
</template>

<script>
import SuperAdminLayout from '../layouts/SuperAdminLayout.vue'
import Table from '../components/Table.vue'
import Modal from '../components/Modal.vue'
import { ref, onMounted } from 'vue'
import axios from 'axios'

export default {
  name: 'IsencaoTaxa',
  components: { SuperAdminLayout, Table, Modal },
  setup() {
    const isencoes = ref([])
    const columns = ['Escola', 'Data de Início', 'Data de Fim']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, escola: '', dataInicio: '', dataFim: '' })

    const token = localStorage.getItem('token')
    const config = { headers: { Authorization: `Bearer ${token}` } }

    // Carregar isenções
    const fetchIsencoes = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/isencoes', config)
        isencoes.value = response.data
      } catch (err) {
        console.error('Erro ao buscar isenções:', err)
      }
    }

    // Abrir modal
    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, escola: '', dataInicio: '', dataFim: '' }
    }

    // Fechar modal
    function closeModal() {
      isModalOpen.value = false
    }

    // Editar isenção
    function editIsencao(isencao) {
      editMode.value = true
      isModalOpen.value = true
      form.value = { ...isencao }
    }

    // Excluir isenção
    const deleteIsencao = async (isencao) => {
      if (!confirm(`Deseja realmente excluir a isenção da escola ${isencao.escola}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/isencoes/${isencao.id}`, config)
        fetchIsencoes()
      } catch (err) {
        console.error('Erro ao deletar isenção:', err)
      }
    }

    // Submeter formulário
    const submitForm = async () => {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/isencoes/${form.value.id}`, form.value, config)
        } else {
          await axios.post('http://localhost:3000/api/isencoes', form.value, config)
        }
        closeModal()
        fetchIsencoes()
      } catch (err) {
        console.error('Erro ao salvar isenção:', err)
      }
    }

    onMounted(() => fetchIsencoes())

    return {
      isencoes,
      columns,
      isModalOpen,
      editMode,
      form,
      openModal,
      closeModal,
      submitForm,
      editIsencao,
      deleteIsencao
    }
  }
}
</script>

<style scoped>
.isencao-page {
  padding: 20px;
}

button {
  margin-bottom: 20px;
  padding: 8px 16px;
  background-color: seagreen;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #2d8a4e;
}
</style>
