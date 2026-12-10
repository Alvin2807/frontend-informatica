import Vue from 'vue'
import Vuex from 'vuex'
import Api from '@/Api'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    token: sessionStorage.getItem('token') || null,
    usuario: JSON.parse(sessionStorage.getItem('usuario') || 'null'),
    autenticado: !!sessionStorage.getItem('token')
  },
  getters: {
    estaAutenticado: state => state.autenticado,

    obtenerUsuario: state => state.usuario,

    obtenerToken: state => state.token,

    obtenerRol: state => state.usuario?.rol || null,

    obtenerPermisos: state => state.usuario?.rol?.permisos || []
  },
  mutations: {
    LOGIN(state, datos) {
      state.token = datos.token
      state.usuario = datos.usuario
      state.autenticado = true

      sessionStorage.setItem('token', datos.token)
      sessionStorage.setItem('usuario', JSON.stringify(datos.usuario))

      Api.defaults.headers.common['Authorization'] = `Bearer ${datos.token}`
    },

    LOGOUT(state){
      state.token = null
      state.usuario = null
      state.autenticado = false

      sessionStorage.removeItem('token')
      sessionStorage.removeItem('usuario')

      delete Api.defaults.headers.common['Autorization']
    }
  },
  actions: {
    async login({ commit }, credenciales) {
        try {
            const respuesta = await Api.post('/login', credenciales);

            const datos = respuesta.data;

            if (datos.ok === false) {
                throw datos;
            }

            // Guardar token y usuario
            commit('LOGIN', {
                token: datos.token,
                usuario: datos.usuario
            });

            return datos;

        } catch (error) {

            if (error.response) {
                throw error.response.data;
            }

            throw {
                message: 'No se pudo conectar con el servidor.'
            };
        }
    },

    logout({commit}){
      commit('LOGOUT')
    }
  },
  modules: {
  }
})
