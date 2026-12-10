<template>
    <v-app>
        <hello-world/>
          <v-main class="login-background">
            <v-container fill-height>
              <v-row justify="center" align="center">
                <v-col cols="12" sm="10" md="9" lg="8">
                  <v-card class="login-card" rounded="xl" elevation="12">
                    <v-row no-gutters>
                      <!-- Panel izquierdo -->
                      <v-col
                        cols="12"
                        md="5"
                        class="blue darken-4 white--text pa-8 text-center
                              d-flex flex-column justify-center align-center"
                      >
                        <img height="250px"  :src="require('../assets/casitas.png')" alt="">

                        <h1 class="text-h4 font-weight-bold mt-6">
                          Sistema de Inventario de Insumos
                        </h1>

                        <p class="mt-4 text-subtitle-1">
                          Control eficiente de tus insumos y existencias.
                        </p>
                      </v-col>

                      <!-- Formulario -->
                      <v-col cols="12" md="7" class="pa-6 pa-md-10">
                        <div class="text-center mb-6">
                        <img  height="100px" class="mx-3"  :src="require('../assets/ministerio.png')" alt="">
                        <img  height="90px" :src="require('../assets/sistema.png')" alt="">


                          <h2 class="text-h5 font-weight-bold mt-3">
                            Iniciar sesión
                          </h2>

                          <p class="grey--text mt-2">
                            Ingresa tus credenciales para acceder al sistema
                          </p>
                        </div>

                        <v-form ref="form" @submit.prevent="iniciarSesion">
                          <v-text-field
                            v-model="usuario"
                            label="Usuario"
                            prepend-inner-icon="mdi-account"
                            outlined
                            :disabled="cargando"
                            rounded
                          />

                          <v-text-field
                            v-model="password"
                            label="Contraseña"
                            prepend-inner-icon="mdi-lock"
                            :append-icon="mostrarPassword ? 'mdi-eye' : 'mdi-eye-off'"
                            :type="mostrarPassword ? 'text' : 'password'"
                            @click:append="mostrarPassword = !mostrarPassword"
                            outlined
                            :disabled="cargando"
                            rounded
                          />

                          <v-alert
                            v-if="mensaje"
                            :type="tipoMensaje"
                            dense
                            text
                            class="mx-3"
                          >
                            {{ mensaje }}
                          </v-alert>

                          <v-btn
                            type="submit"
                            color="primary"
                            block
                            large
                            rounded
                            :loading="cargando"
                            :disabled="cargando"
                          >
                            <v-icon left>mdi-login</v-icon>
                            Ingresar
                          </v-btn>
                        </v-form>

                        <v-divider class="my-6" />

                        <p class="text-center caption grey--text mb-0">
                          Sistema de Inventario de Insumos v2.0
                        </p>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
              </v-row>
            </v-container>
          </v-main>
    </v-app>
</template>
<script>
import HelloWorld from '@/components/HelloWorld.vue';
export default {
  components: { HelloWorld },
    data() {
        return {
          usuario: '',
          password: '',
          mostrarPassword: false,
          cargando: false,
          mensaje: '',
          tipoMensaje: 'error'
        }
    },

    methods: {
    async iniciarSesion() {
      this.mensaje = ''

      if (!this.usuario || !this.password) {
        this.mensaje = 'Ingrese el usuario y la contraseña'
        this.tipoMensaje = 'warning'
        return
      }

      this.cargando = true

      try {
        
        const respuesta = await this.$store.dispatch('login', {
          usuario: this.usuario,
          password: this.password
        }) 

        setTimeout(()=>{
          this.mensaje = respuesta.message || 'Inicio sesión exitoso'
          this.tipoMensaje = 'success'
         
        },3000)

         this.$router.push({name: 'Bienvenida'})
       

        
      } catch (error) {
        this.mensaje = this.obtenerMensaje(error)
        this.tipoMensaje = 'error'
      } finally {
        this.cargando = false
      }
    },

    obtenerMensaje(error) {

      // Mensaje principal de Laravel
      if (error.message) {
        return error.message
      }

      // Errores de validación de Laravel
      if (error.errors) {

        const primerCampo = Object.keys(error.errors)[0]

        if (primerCampo) {
          const errores = error.errors[primerCampo]

          return Array.isArray(errores)
            ? errores[0]
            : errores
        }
      }

      return 'No se pudo iniciar sesión.'

    }

  
  }
}
</script>

<style scoped>
.login-background {
  background: linear-gradient(135deg, #e3f2fd, #f5f7fb);
  min-height: 100vh;
}

.login-card {
  overflow: hidden;
  border-radius: 18px !important;
}

@media (max-width: 600px) {
  .login-card {
    margin: 12px 0;
  }
}
</style>