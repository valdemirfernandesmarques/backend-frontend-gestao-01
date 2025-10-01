<template>
  <AdminEscolaLayout>
    <div class="alunos-page">
      <h1>Gerenciar Alunos</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Aluno</button>

      <!-- Tabela de alunos -->
      <Table :data="alunos" :columns="columns" @delete="deletarAluno" @edit="editarAluno" />

      <!-- Modal para adicionar/editar aluno -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Aluno' : 'Adicionar Aluno' }}</h2>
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
            <label>Telefone:</label>
            <input v-model="form.telefone" />
          </div>
          <div>
            <label>Data de Nascimento:</label>
            <input type="date" v-model="form.dataNascimento" />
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
  name: 'Alunos',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const alunos = ref([])
    const modalidades = ref([])
    const columns = ['Nome', 'CPF', 'Telefone', 'Data de Nascimento', 'Modalidade']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', cpf: '', telefone: '', dataNascimento: '', modalidadeId: null })

    const token = localStorage.getItem('token')
    const headers = { Authorization: `Bearer ${token}` }

    // Carregar alunos
    const carregarAlunos = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/alunos', { headers })
        alunos.value = response.data
      } catch (err) {
        console.error('Erro ao carregar alunos:', err)
      }
    }

    // Carregar modalidades para dropdown
    const carregarModalidades = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/modalidades', { headers })
        modalidades.value = response.data
      } catch (err) {
        console.error('Erro ao carregar modalidades:', err)
      }
    }

    onMounted(() => {
      carregarAlunos()
      carregarModalidades()
    })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', cpf: '', telefone: '', dataNascimento: '', modalidadeId: null }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    async function submitForm() {
      try {
        if (editMode.value) {
          // Editar aluno
          await axios.put(`http://localhost:3000/api/alunos/${form.value.id}`, form.value, { headers })
        } else {
          // Criar aluno
          await axios.post('http://localhost:3000/api/alunos', form.value, { headers })
        }
        closeModal()
        carregarAlunos()
      } catch (err) {
        console.error('Erro ao salvar aluno:', err)
      }
    }

    function editarAluno(aluno) {
      editMode.value = true
      form.value = { ...aluno }
      isModalOpen.value = true
    }

    async function deletarAluno(aluno) {
      if (!confirm(`Deseja realmente excluir o aluno ${aluno.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/alunos/${aluno.id}`, { headers })
        carregarAlunos()
      } catch (err) {
        console.error('Erro ao deletar aluno:', err)
      }
    }

    return { alunos, modalidades, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm, editarAluno, deletarAluno }
  }
}
</script>

<style scoped>
.alunos-page {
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
