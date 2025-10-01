<template>
  <div class="login-page">
    <div class="login-box">
      <h1>Sistema de Gestão de Escolas de Dança</h1>
      <form @submit.prevent="login">
        <div class="form-group">
          <label for="email">E-mail</label>
          <input type="email" id="email" v-model="email" required />
        </div>

        <div class="form-group">
          <label for="password">Senha</label>
          <input type="password" id="password" v-model="password" required />
        </div>

        <button type="submit" :disabled="loading">
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>

      <router-link to="/recuperar-senha" class="forgot">
        Esqueci minha senha
      </router-link>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

export default {
  name: 'Login',
  setup() {
    const email = ref('')
    const password = ref('')
    const error = ref('')
    const loading = ref(false)
    const router = useRouter()

    async function login() {
      error.value = ''
      loading.value = true

      try {
        const response = await axios.post('http://localhost:3000/auth/login', {
          email: email.value,
          password: password.value
        })

        const { token, message } = response.data

        // Aqui vamos buscar o perfil do usuário decodificando o token
        const payload = JSON.parse(atob(token.split('.')[1]))
        const role = payload.perfil

        // Salva no localStorage
        localStorage.setItem('token', token)
        localStorage.setItem('role', role)

        // Redireciona conforme o perfil
        if (role === 'SUPER_ADMIN') {
          router.push('/isencao-taxa') // ou a página inicial do SUPER_ADMIN
        } else if (role === 'ADMIN_ESCOLA') {
          router.push('/escola')
        } else {
          error.value = 'Perfil de usuário não reconhecido.'
        }
      } catch (err) {
        error.value = err.response?.data?.error || 'Erro ao fazer login.'
      } finally {
        loading.value = false
      }
    }

    return { email, password, error, loading, login }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f0f2f5;
}

.login-box {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
  width: 350px;
  text-align: center;
}

h1 {
  font-size: 20px;
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  text-align: left;
  margin-bottom: 15px;
}

label {
  font-size: 14px;
  color: #555;
}

input {
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
}

button {
  width: 100%;
  padding: 12px;
  background-color: dodgerblue;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 10px;
  font-size: 16px;
}

button:disabled {
  background-color: #7aaee8;
  cursor: not-allowed;
}

button:hover:not(:disabled) {
  background-color: #1a75d1;
}

.error {
  margin-top: 10px;
  color: red;
  font-size: 14px;
}

.forgot {
  display: block;
  margin-top: 15px;
  font-size: 14px;
  color: #1a75d1;
  text-decoration: none;
}
</style>
