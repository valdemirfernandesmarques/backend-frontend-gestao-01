<template>
  <AdminEscolaLayout>
    <div class="professor-page">
      <h1>Gerenciar Professores</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Professor</button>

      <!-- Tabela de professores -->
      <Table :data="professores" :columns="columns" @delete="deletarProfessor" @edit="editarProfessor" />

      <!-- Modal para adicionar/editar professor -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Professor' : 'Adicionar Professor' }}</h2>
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
            <label>Telefone:</label>
            <input v-model="form.telefone" />
          </div>
          <div>
            <label>CPF:</label>
            <input v-model="form.cpf" />
          </div>
          <div>
            <label>Modalidade:</label>
            <select v-model="form.modalidadeId">
              <option v-for="mod in modalidades" :key="mod.id" :value="mod.id">
                {{ mod.nome }}
              </option>
            </select>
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
  name: 'Professor',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const professores = ref([])
    const modalidades = ref([])
    const columns = ['Nome', 'Email', 'Telefone', 'CPF', 'Modalidade']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', email: '', telefone: '', cpf: '', modalidadeId: null })

    const token = localStorage.getItem('token')
    const headers = { Authorization: `Bearer ${token}` }

    // Carregar professores
    const carregarProfessores = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/professores', { headers })
        professores.value = response.data
      } catch (err) {
        console.error('Erro ao carregar professores:', err)
      }
    }

    // Carregar modalidades
    const carregarModalidades = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/modalidades', { headers })
        modalidades.value = response.data
      } catch (err) {
        console.error('Erro ao carregar modalidades:', err)
      }
    }

    onMounted(() => {
      carregarProfessores()
      carregarModalidades()
    })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', email: '', telefone: '', cpf: '', modalidadeId: null }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    async function submitForm() {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/professores/${form.value.id}`, form.value, { headers })
        } else {
          await axios.post('http://localhost:3000/api/professores', form.value, { headers })
        }
        closeModal()
        carregarProfessores()
      } catch (err) {
        console.error('Erro ao salvar professor:', err)
      }
    }

    function editarProfessor(professor) {
      editMode.value = true
      form.value = { ...professor }
      isModalOpen.value = true
    }

    async function deletarProfessor(professor) {
      if (!confirm(`Deseja realmente excluir o professor ${professor.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/professores/${professor.id}`, { headers })
        carregarProfessores()
      } catch (err) {
        console.error('Erro ao deletar professor:', err)
      }
    }

    return { professores, modalidades, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm, editarProfessor, deletarProfessor }
  }
}
</script>

<style scoped>
.professor-page {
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
