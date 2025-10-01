// frontend/src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Layouts
import AdminEscolaLayout from '../layouts/AdminEscolaLayout.vue'
import SuperAdminLayout from '../layouts/SuperAdminLayout.vue'

// Views
import Login from '../views/Login.vue'
import RecuperarSenha from '../views/RecuperarSenha.vue'
import ResetSenha from '../views/ResetSenha.vue'

// ADMIN_ESCOLA
import Escola from '../views/Escola.vue'
import Alunos from '../views/Alunos.vue'
import Professor from '../views/Professor.vue'
import Turma from '../views/Turma.vue'
import ProfessorModalidade from '../views/ProfessorModalidade.vue'
import Matricula from '../views/Matricula.vue'
import Mensalidade from '../views/Mensalidade.vue'
import Modalidade from '../views/Modalidade.vue'
import Pagamentos from '../views/Pagamentos.vue'
import Produtos from '../views/Produtos.vue'
import Venda from '../views/Venda.vue'
import VendaItem from '../views/VendaItem.vue'
import Relatorio from '../views/Relatorio.vue'
import Estoque from '../views/Estoque.vue'
import Funcionarios from '../views/Funcionarios.vue'
import Comissao from '../views/Comissao.vue'

// SUPER_ADMIN
import IsencaoTaxa from '../views/IsencaoTaxa.vue'

// Auth Guard
import { authGuard } from '../auth/authGuard.js'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/recuperar-senha',
    name: 'RecuperarSenha',
    component: RecuperarSenha
  },
  {
    path: '/reset-password/:token',
    name: 'ResetSenha',
    component: ResetSenha
  },
  // Rotas ADMIN_ESCOLA
  {
    path: '/escola',
    component: AdminEscolaLayout,
    beforeEnter: authGuard,
    children: [
      { path: '', component: Escola },
      { path: 'alunos', component: Alunos },
      { path: 'professores', component: Professor },
      { path: 'turmas', component: Turma },
      { path: 'professor-modalidade', component: ProfessorModalidade },
      { path: 'matriculas', component: Matricula },
      { path: 'mensalidades', component: Mensalidade },
      { path: 'modalidades', component: Modalidade },
      { path: 'pagamentos', component: Pagamentos },
      { path: 'produtos', component: Produtos },
      { path: 'vendas', component: Venda },
      { path: 'venda-itens', component: VendaItem },
      { path: 'relatorios', component: Relatorio },
      { path: 'estoque', component: Estoque },
      { path: 'funcionarios', component: Funcionarios },
      { path: 'comissao', component: Comissao }
    ]
  },
  // Rotas SUPER_ADMIN
  {
    path: '/super',
    component: SuperAdminLayout,
    beforeEnter: authGuard,
    children: [
      { path: '', redirect: '/super/isencao-taxa' },
      { path: 'isencao-taxa', component: IsencaoTaxa },
      // Futuras rotas do SUPER_ADMIN
      // { path: 'escolas', component: SuperAdminEscolas },
      // { path: 'usuarios', component: SuperAdminUsuarios },
      // { path: 'modalidades', component: SuperAdminModalidades },
      // { path: 'relatorios', component: SuperAdminRelatorios },
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
