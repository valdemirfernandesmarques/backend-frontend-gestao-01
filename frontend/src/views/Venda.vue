<template>
  <AdminEscolaLayout>
    <div class="container">
      <header>
        <h1><i class="fas fa-store"></i> PDV Interno - Escola de Dança</h1>
        <div class="school-info">
          <span class="logo">Dança & Movimento</span>
          <span>{{ currentDate }}</span>
          <span>{{ currentTime }}</span>
        </div>
      </header>

      <div class="main-content">
        <!-- Produtos -->
        <div class="products-section">
          <h2><i class="fas fa-box-open"></i> Produtos em Estoque</h2>
          <div class="category-filter">
            <button 
              class="category-btn" 
              v-for="cat in categories" 
              :key="cat.id"
              :class="{ active: selectedCategory === cat.id }"
              @click="filterCategory(cat.id)">
              {{ cat.name }}
            </button>
          </div>

          <div class="products-grid">
            <div 
              v-for="product in filteredProducts" 
              :key="product.id" 
              class="product-card"
              @click="addToCart(product)">
              
              <div class="product-image">
                <img v-if="product.image" :src="product.image" alt="Produto">
                <span v-else>{{ product.icon || '📦' }}</span>
              </div>
              <div class="product-name">{{ product.name }}</div>
              <div class="product-price">R$ {{ product.price.toFixed(2) }}</div>
              <div class="product-stock">Estoque: {{ product.stock }}</div>
              <div class="product-actions">
                <button class="delete-product-btn" @click.stop="confirmDeleteProduct(product)">
                  <i class="fas fa-trash"></i> Excluir
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Carrinho -->
        <div class="cart-section">
          <h2><i class="fas fa-shopping-cart"></i> Carrinho de Vendas</h2>
          <div class="cart-items">
            <div v-if="cart.length === 0" class="empty-cart-message">Seu carrinho está vazio</div>
            <div v-for="item in cart" :key="item.id" class="cart-item">
              <div class="item-info">
                <div class="item-name">{{ item.name }}</div>
                <div class="item-price">R$ {{ item.price.toFixed(2) }}</div>
              </div>
              <div class="item-quantity">
                <button class="quantity-btn minus" @click="decreaseQuantity(item.id)">-</button>
                <span>{{ item.quantity }}</span>
                <button class="quantity-btn plus" @click="increaseQuantity(item.id)">+</button>
              </div>
              <div class="item-total">R$ {{ (item.price * item.quantity).toFixed(2) }}</div>
            </div>
          </div>

          <div class="cart-summary">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>R$ {{ subtotal.toFixed(2) }}</span>
            </div>

            <div class="payment-methods">
              <button 
                v-for="method in paymentMethods" 
                :key="method.id" 
                :class="['payment-btn', { active: selectedPaymentMethod === method.id }]"
                @click="selectPaymentMethod(method.id)">
                <i :class="method.icon"></i> {{ method.name }}
              </button>
            </div>

            <div class="summary-row total">
              <span>Total:</span>
              <span>R$ {{ subtotal.toFixed(2) }}</span>
            </div>

            <div class="action-buttons">
              <button class="btn cancel-btn" @click="showCancelModal=true"><i class="fas fa-times"></i> Cancelar Venda</button>
              <button class="btn checkout-btn" @click="checkout"><i class="fas fa-check"></i> Finalizar Venda</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Painel de cadastro de produto -->
      <div class="admin-panel">
        <h2><i class="fas fa-plus-circle"></i> Cadastrar Novo Produto</h2>
        <div class="admin-form">
          <div class="form-group">
            <label>Nome do Produto</label>
            <input type="text" v-model="newProduct.name" class="form-control" placeholder="Ex: Camiseta">
          </div>
          <div class="form-group">
            <label>Categoria</label>
            <select v-model="newProduct.category" class="form-control">
              <option value="food">Alimentação</option>
              <option value="drinks">Bebidas</option>
              <option value="clothing">Vestuário</option>
              <option value="accessories">Acessórios</option>
            </select>
          </div>
          <div class="form-group">
            <label>Preço (R$)</label>
            <input type="number" v-model.number="newProduct.price" class="form-control" min="0" step="0.01">
          </div>
          <div class="form-group">
            <label>Estoque Inicial</label>
            <input type="number" v-model.number="newProduct.stock" class="form-control" min="0">
          </div>
          <div class="form-group">
            <label>Imagem do Produto</label>
            <div class="image-upload">
              <div class="upload-preview">
                <img v-if="imagePreview" :src="imagePreview" alt="Preview">
                <i v-else class="fas fa-image" style="font-size: 24px; color: #a0aec0;"></i>
              </div>
              <input type="file" ref="productImage" @change="onFileChange" accept="image/*" style="display: none;">
              <button class="upload-btn" @click="$refs.productImage.click()"><i class="fas fa-upload"></i> Selecionar Imagem</button>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn btn-secondary" @click="clearForm"><i class="fas fa-eraser"></i> Limpar</button>
            <button class="btn btn-primary" @click="addProduct"><i class="fas fa-save"></i> Cadastrar Produto</button>
          </div>
        </div>
      </div>

      <!-- Notificação -->
      <div class="notification" :class="{ show: notification.show, error: notification.error }">
        <i class="fas" :class="notification.error ? 'fa-times-circle' : 'fa-check-circle'"></i>
        <span>{{ notification.message }}</span>
      </div>

      <!-- Modal Cancelamento -->
      <Modal v-if="showCancelModal" @close="showCancelModal=false">
        <template #header>Confirmar Cancelamento</template>
        <p>Deseja realmente cancelar a venda?</p>
        <template #footer>
          <button class="btn btn-secondary" @click="showCancelModal=false">Não</button>
          <button class="btn cancel-btn" @click="confirmCancelSale">Sim</button>
        </template>
      </Modal>

      <!-- Modal Exclusão -->
      <Modal v-if="showDeleteModal" @close="showDeleteModal=false">
        <template #header>Excluir Produto</template>
        <p>Deseja realmente excluir o produto "{{ productToDelete?.name }}"?</p>
        <template #footer>
          <button class="btn btn-secondary" @click="showDeleteModal=false">Cancelar</button>
          <button class="btn cancel-btn" @click="confirmDeleteProduct">Excluir</button>
        </template>
      </Modal>
    </div>
  </AdminEscolaLayout>
</template>

<script>
import AdminEscolaLayout from '../layouts/AdminEscolaLayout.vue'
import Modal from '../components/Modal.vue'
import { ref, reactive, computed, onMounted } from 'vue'

export default {
  components: { AdminEscolaLayout, Modal },
  setup() {
    const currentDate = ref(new Date().toLocaleDateString('pt-BR'))
    const currentTime = ref(new Date().toLocaleTimeString('pt-BR'))

    setInterval(() => {
      currentTime.value = new Date().toLocaleTimeString('pt-BR')
    }, 1000)

    const categories = ref([
      { id: 'all', name: 'Todos' },
      { id: 'food', name: 'Alimentação' },
      { id: 'drinks', name: 'Bebidas' },
      { id: 'clothing', name: 'Vestuário' },
      { id: 'accessories', name: 'Acessórios' }
    ])
    const selectedCategory = ref('all')

    const products = ref([])
    const cart = ref([])
    const selectedPaymentMethod = ref(null)
    const paymentMethods = ref([
      { id: 'pix', name: 'PIX', icon: 'fas fa-qrcode' },
      { id: 'credit', name: 'Crédito', icon: 'fas fa-credit-card' },
      { id: 'debit', name: 'Débito', icon: 'fas fa-credit-card' },
      { id: 'cash', name: 'Dinheiro', icon: 'fas fa-money-bill-wave' }
    ])

    const newProduct = reactive({ id: null, name: '', category: 'food', price: 0, stock: 0, image: '' })
    const imagePreview = ref(null)

    const notification = reactive({ show: false, message: '', error: false })
    const showCancelModal = ref(false)
    const showDeleteModal = ref(false)
    const productToDelete = ref(null)

    // Filtros
    const filteredProducts = computed(() => {
      if (selectedCategory.value === 'all') return products.value
      return products.value.filter(p => p.category === selectedCategory.value)
    })

    // Subtotal
    const subtotal = computed(() => {
      return cart.value.reduce((acc, item) => acc + item.price * item.quantity, 0)
    })

    // Métodos
    const filterCategory = (cat) => {
      selectedCategory.value = cat
    }

    const addToCart = (product) => {
      if (product.stock <= 0) {
        showNotification('Produto sem estoque!', true)
        return
      }
      const item = cart.value.find(i => i.id === product.id)
      if (item) {
        if (item.quantity < product.stock) {
          item.quantity++
        } else {
          showNotification('Estoque insuficiente!', true)
        }
      } else {
        cart.value.push({ ...product, quantity: 1 })
      }
    }

    const increaseQuantity = (id) => {
      const item = cart.value.find(i => i.id === id)
      const product = products.value.find(p => p.id === id)
      if (item && product && item.quantity < product.stock) {
        item.quantity++
      }
    }

    const decreaseQuantity = (id) => {
      const item = cart.value.find(i => i.id === id)
      if (item) {
        if (item.quantity > 1) {
          item.quantity--
        } else {
          cart.value = cart.value.filter(i => i.id !== id)
        }
      }
    }

    const selectPaymentMethod = (method) => {
      selectedPaymentMethod.value = method
    }

    const cancelSale = () => {
      showCancelModal.value = true
    }

    const confirmCancelSale = () => {
      cart.value = []
      selectedPaymentMethod.value = null
      showCancelModal.value = false
      showNotification('Venda cancelada!', false)
    }

    const checkout = () => {
      if (cart.value.length === 0) {
        showNotification('Carrinho vazio!', true)
        return
      }
      if (!selectedPaymentMethod.value) {
        showNotification('Selecione uma forma de pagamento!', true)
        return
      }
      // Atualiza estoque
      cart.value.forEach(item => {
        const p = products.value.find(prod => prod.id === item.id)
        if (p) p.stock -= item.quantity
      })
      cart.value = []
      selectedPaymentMethod.value = null
      showNotification('Venda finalizada com sucesso!', false)
    }

    const addProduct = () => {
      if (!newProduct.name || newProduct.price <= 0 || newProduct.stock < 0) {
        showNotification('Preencha todos os campos corretamente!', true)
        return
      }
      newProduct.id = Date.now()
      if (imagePreview.value) {
        newProduct.image = imagePreview.value
      }
      products.value.push({ ...newProduct })
      clearForm()
      showNotification('Produto cadastrado com sucesso!', false)
    }

    const clearForm = () => {
      newProduct.id = null
      newProduct.name = ''
      newProduct.category = 'food'
      newProduct.price = 0
      newProduct.stock = 0
      newProduct.image = ''
      imagePreview.value = null
    }

    const onFileChange = (e) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (ev) => {
          imagePreview.value = ev.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    const confirmDeleteProduct = (product) => {
      productToDelete.value = product
      showDeleteModal.value = true
    }

    const confirmDeleteProductAction = () => {
      products.value = products.value.filter(p => p.id !== productToDelete.value.id)
      showDeleteModal.value = false
      showNotification('Produto excluído com sucesso!', false)
    }

    const showNotification = (message, error = false) => {
      notification.message = message
      notification.error = error
      notification.show = true
      setTimeout(() => { notification.show = false }, 3000)
    }

    return {
      currentDate, currentTime,
      categories, selectedCategory,
      products, cart, paymentMethods,
      selectedPaymentMethod,
      newProduct, imagePreview,
      filteredProducts, subtotal,
      notification,
      showCancelModal, showDeleteModal, productToDelete,
      filterCategory, addToCart, increaseQuantity, decreaseQuantity,
      selectPaymentMethod, cancelSale, confirmCancelSale,
      checkout, addProduct, clearForm, onFileChange,
      confirmDeleteProduct, confirmDeleteProductAction
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20px;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
h1 {
  color: dodgerblue;
}
.category-btn.active {
  background: dodgerblue;
  color: white;
}
.product-card {
  border: 1px solid #ccc;
  padding: 10px;
  cursor: pointer;
}
.product-card:hover {
  border-color: dodgerblue;
}
.cart-section, .products-section, .admin-panel {
  margin-top: 20px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.btn-primary {
  background: dodgerblue;
  color: white;
}
.btn-secondary {
  background: gray;
  color: white;
}
.cancel-btn {
  background: red;
  color: white;
}
.checkout-btn {
  background: green;
  color: white;
}
.notification {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px;
  border-radius: 6px;
  background: #4caf50;
  color: white;
  display: none;
}
.notification.show {
  display: flex;
  align-items: center;
}
.notification.error {
  background: red;
}
</style>
