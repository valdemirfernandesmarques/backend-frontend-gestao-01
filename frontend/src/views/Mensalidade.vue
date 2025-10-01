<template>
  <AdminEscolaLayout>
    <div class="mensalidade-page">
      <h1>Gerenciar Mensalidades</h1>

      <!-- Botão para abrir modal -->
      <button @click="openModal">Adicionar Mensalidade</button>

      <!-- Tabela de mensalidades -->
      <Table :data="mensalidades" :columns="columns" @edit="editarMensalidade" @delete="deletarMensalidade" />

      <!-- Modal para adicionar/editar mensalidade -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Mensalidade' : 'Nova Mensalidade' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Aluno:</label>
            <select v-model="form.alunoId" required>
              <option v-for="aluno in alunos" :key="aluno.id" :value="aluno.id">
                {{ aluno.nome }}
              </option>
            </select>
          </div>

          <div>
            <label>Valor (R$):</label>
            <input type="number" v-model="form.valor" step="0.01" required />
          </div>

          <div>
            <label>Data de Vencimento:</label>
            <input type="date" v-model="form.vencimento" required />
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
  name: 'Mensalidade',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const mensalidades = ref([])
    const alunos = ref([])
    const columns = ['Aluno', 'Valor', 'Vencimento']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ id: null, alunoId: null, valor: '', vencimento: '' })

    const token = localStorage.getItem('token')
    const headers = { Authorization: `Bearer ${token}` }

    // Carregar mensalidades
    const carregarMensalidades = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/mensalidades', { headers })
        mensalidades.value = response.data
      } catch (err) {
        console.error('Erro ao carregar mensalidades:', err)
      }
    }

    // Carregar alunos
    const carregarAlunos = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/alunos', { headers })
        alunos.value = response.data
      } catch (err) {
        console.error('Erro ao carregar alunos:', err)
      }
    }

    onMounted(() => {
      carregarMensalidades()
      carregarAlunos()
    })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { id: null, alunoId: null, valor: '', vencimento: '' }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    async function submitForm() {
      try {
        if (editMode.value) {
          await axios.put(`http://localhost:3000/api/mensalidades/${form.value.id}`, form.value, { headers })
        } else {
          await axios.post('http://localhost:3000/api/mensalidades', form.value, { headers })
        }
        closeModal()
        carregarMensalidades()
      } catch (err) {
        console.error('Erro ao salvar mensalidade:', err)
      }
    }

    function editarMensalidade(mensalidade) {
      editMode.value = true
      form.value = { ...mensalidade }
      isModalOpen.value = true
    }

    async function deletarMensalidade(mensalidade) {
      if (!confirm('Deseja realmente excluir esta mensalidade?')) return
      try {
        await axios.delete(`http://localhost:3000/api/mensalidades/${mensalidade.id}`, { headers })
        carregarMensalidades()
      } catch (err) {
        console.error('Erro ao deletar mensalidade:', err)
      }
    }

    return { mensalidades, alunos, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm, editarMensalidade, deletarMensalidade }
  }
}
</script>

<style scoped>
.mensalidade-page {
  padding: 20px;
}

button {
  margin-bottom: 20px;
  padding: 8px 16px;
  background-color: darkorange;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: orangered;
}
</style>
