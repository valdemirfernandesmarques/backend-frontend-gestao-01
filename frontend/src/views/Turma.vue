<template>
  <AdminEscolaLayout>
    <div class="turma-page">
      <h1>Gerenciar Turmas</h1>

      <!-- Botão para abrir modal de cadastro -->
      <button @click="openModal">Adicionar Turma</button>

      <!-- Tabela de turmas -->
      <Table :data="turmas" :columns="columns" @delete="deletarTurma" @edit="editarTurma" />

      <!-- Modal para adicionar/editar turma -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Turma' : 'Adicionar Turma' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Nome da Turma:</label>
            <input v-model="form.nome" required />
          </div>
          <div>
            <label>Modalidade:</label>
            <select v-model="form.modalidadeId" required>
              <option v-for="mod in modalidades" :key="mod.id" :value="mod.id">
                {{ mod.nome }}
              </option>
            </select>
          </div>
          <div>
            <label>Professor:</label>
            <select v-model="form.professorId" required>
              <option v-for="prof in professores" :key="prof.id" :value="prof.id">
                {{ prof.nome }}
              </option>
            </select>
          </div>
          <div>
            <label>Horário:</label>
            <input type="text" v-model="form.horario" placeholder="Ex: Seg/Qua 18:00-19:30" />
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
  name: 'Turma',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const turmas = ref([])
    const modalidades = ref([])
    const professores = ref([])
    const columns = ['Nome', 'Modalidade', 'Professor', 'Horário']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, nome: '', modalidadeId: null, professorId: null, horario: '' })

    const token = localStorage.getItem('token')
    const headers = { Authorization: `Bearer ${token}` }

    // Carregar turmas
    const carregarTurmas = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/turmas', { headers })
        turmas.value = response.data
      } catch (err) {
        console.error('Erro ao carregar turmas:', err)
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

    // Carregar professores
    const carregarProfessores = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/professores', { headers })
        professores.value = response.data
      } catch (err) {
        console.error('Erro ao carregar professores:', err)
      }
    }

    onMounted(() => {
      carregarTurmas()
      carregarModalidades()
      carregarProfessores()
    })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, nome: '', modalidadeId: null, professorId: null, horario: '' }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    async function submitForm() {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/turmas/${form.value.id}`, form.value, { headers })
        } else {
          await axios.post('http://localhost:3000/api/turmas', form.value, { headers })
        }
        closeModal()
        carregarTurmas()
      } catch (err) {
        console.error('Erro ao salvar turma:', err)
      }
    }

    function editarTurma(turma) {
      editMode.value = true
      form.value = { ...turma }
      isModalOpen.value = true
    }

    async function deletarTurma(turma) {
      if (!confirm(`Deseja realmente excluir a turma ${turma.nome}?`)) return
      try {
        await axios.delete(`http://localhost:3000/api/turmas/${turma.id}`, { headers })
        carregarTurmas()
      } catch (err) {
        console.error('Erro ao deletar turma:', err)
      }
    }

    return { turmas, modalidades, professores, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm, editarTurma, deletarTurma }
  }
}
</script>

<style scoped>
.turma-page {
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
