<template>
  <AdminEscolaLayout>
    <div class="venda-page">
      <h1>Gerenciar Vendas</h1>

      <!-- Botão para abrir modal -->
      <button @click="openModal">Registrar Venda</button>

      <!-- Tabela de vendas -->
      <Table :data="vendas" :columns="columns" />

      <!-- Modal para adicionar/editar venda -->
      <Modal v-if="isModalOpen" @close="closeModal">
        <h2>{{ editMode ? 'Editar Venda' : 'Nova Venda' }}</h2>
        <form @submit.prevent="submitForm">
          <div>
            <label>Produto:</label>
            <input v-model="form.produto" placeholder="Nome do produto" required />
          </div>
          <div>
            <label>Quantidade:</label>
            <input type="number" v-model="form.quantidade" required />
          </div>
          <div>
            <label>Preço Unitário:</label>
            <input type="number" v-model="form.precoUnitario" required />
          </div>
          <div>
            <label>Data:</label>
            <input type="date" v-model="form.data" required />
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
  name: 'Venda',
  components: { AdminEscolaLayout, Table, Modal },
  setup() {
    const vendas = ref([
      { produto: 'Uniforme Ballet', quantidade: 2, precoUnitario: 120, data: '2025-10-01' },
      { produto: 'Sapatilha Jazz', quantidade: 1, precoUnitario: 80, data: '2025-10-02' },
    ])

    const columns = ['Produto', 'Quantidade', 'Preço Unitário', 'Data']

    const isModalOpen = ref(false)
    const editMode = ref(false)
    const form = ref({ produto: '', quantidade: 0, precoUnitario: 0, data: '' })

    function openModal() {
      isModalOpen.value = true
      editMode.value = false
      form.value = { produto: '', quantidade: 0, precoUnitario: 0, data: '' }
    }

    function closeModal() {
      isModalOpen.value = false
    }

    function submitForm() {
      vendas.value.push({ ...form.value })
      closeModal()
    }

    return { vendas, columns, isModalOpen, editMode, form, openModal, closeModal, submitForm }
  }
}
</script>

<style scoped>
.venda-page {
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
