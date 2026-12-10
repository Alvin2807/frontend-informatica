
<template>
    <div class="sistema-inventario">
        <v-overlay
            :value="loadingRuta"
            z-index="9999"
            opacity="0.85"
            color="#EAF1FA"
        >
            <div class="contenido-cargando">
                <v-progress-circular
                    indeterminate
                    size="150"
                    width="6"
                    color="#17629A"
                >
                    <div class="texto-cargando">
                        Cargando...
                    </div>

                </v-progress-circular>

            </div>

        </v-overlay>

        <!-- BARRA SUPERIOR -->
        <v-app-bar
            app
            height="110"
            color="#F0F6FF"
            elevation="0"
            class="barra-superior"
        >
            <!-- Botón menú -->
              <v-app-bar-nav-icon 
                @click="drawer = !drawer"
                color="#174D7D"
                x-large
              ></v-app-bar-nav-icon>

            <!-- LOGOTIPO -->
            <div class="logo-institucional">
                <img height="100px"  :src="require('../assets/ministerio.png')">
               
            </div>

            <v-divider
                vertical
                class="mx-4"
                color="#7BA5CE"
            />

            <!-- TÍTULO -->
            <div class="titulo-sistema">
                <div>Sistema de Inventario</div>
                <div>de Insumos V2.0</div>
            </div>

            <v-spacer />

            <v-divider
                vertical
                class="mx-5"
                color="#7BA5CE"
            />

            <img height="70px" :src="require('../assets/sistema.png')" alt="">

            <v-divider
                vertical
                class="mx-4 hidden-sm-and-down"
                color="#7BA5CE"
            />

            <!-- USUARIO SUPERIOR -->
            <v-menu offset-y left>
                <template v-slot:activator="{ on, attrs }">
                    <v-btn
                        icon
                        large
                        v-bind="attrs"
                        v-on="on"
                    >
                        <v-icon
                            size="65"
                            color="#174D7D"
                        >
                            mdi-account-circle
                        </v-icon>
                    </v-btn>
                </template>

                <v-list>
                    <v-list-item>
                        <v-list-item-content>
                            <v-list-item-title>
                                {{ nombreUsuario }}
                            </v-list-item-title>

                        </v-list-item-content>
                    </v-list-item>

                    <v-divider />

                    <v-list-item @click="cerrarSesion">
                        <v-list-item-icon>
                            <v-icon color="error">
                                mdi-logout
                            </v-icon>
                        </v-list-item-icon>

                        <v-list-item-title>
                            Cerrar sesión
                        </v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-menu>
        </v-app-bar>

        <!-- MENÚ LATERAL -->
        <v-navigation-drawer
            v-model="drawer"
            app
            width="300"
            color="white"
            :temporary="$vuetify.breakpoint.smAndDown"
            class="menu-lateral"
        >

            <div class="contenido-menu">

                <!-- PERFIL -->
                <div class="perfil-usuario">

                    <v-avatar
                        size="80"
                        color="#D9EAFE"
                    >
                        <v-icon
                            size="50"
                            color="#17629A"
                        >
                            mdi-account
                        </v-icon>
                    </v-avatar>

                    <div class="nombre-usuario">
                        {{ nombreUsuario }}
                    </div>

                   

                </div>

                <v-divider class="separador-menu" />

                <!-- TÍTULO MENÚ -->
                <div class="titulo-menu">
                    MENÚ PRINCIPAL
                </div>

                <!-- OPCIONES -->
                <v-list
                    nav
                    class="lista-opciones"
                >

                    <v-list-item
                        v-for="item in items"
                        :key="item.titulo"
                        :to="item.ruta"
                        exact
                        active-class="menu-activo"
                        class="opcion-menu"
                    >

                        <v-list-item-icon>
                            <v-icon size="35">
                                {{ item.icono }}
                            </v-icon>
                        </v-list-item-icon>

                        <v-list-item-content>
                            <v-list-item-title>
                                {{ item.titulo }}
                            </v-list-item-title>
                        </v-list-item-content>

                        <v-list-item-icon>
                            <v-icon
                                v-if="$route.path === item.ruta"
                                size="30"
                            >
                                mdi-chevron-right
                            </v-icon>
                        </v-list-item-icon>

                    </v-list-item>

                </v-list>

                <v-spacer />

              

            </div>

        </v-navigation-drawer>

        <!-- CONTENIDO PRINCIPAL -->
        <v-main class="fondo-principal">

            <v-container
                fluid
                class="contenedor-principal"
            >

                <router-view />

            </v-container>

        </v-main>

    </div>
</template>

<script>
export default {
    name: 'SistemaBasico',

    data() {
        return {
            drawer: null,
            loadingRuta:false,
            items: [
                {
                    titulo: 'Modelos',
                    icono: 'mdi-laptop',
                    ruta: '/inicio/modelos'
                },
                {
                    titulo: 'Artículos',
                    icono: 'mdi-cube',
                    ruta: '/inicio/articulos'
                },
                {
                    titulo: 'Solicitudes',
                    icono: 'mdi-clipboard-text',
                    ruta: '/inicio/solicitudes'
                }
            ],

            usuario: {}
        }
    },

    

    computed: {

        usuarioActual() {
            return this.$store.getters.obtenerUsuario ||
                this.usuario
        },

        nombreUsuario() {
            const u = this.usuarioActual || {}

            return (
                (u.nombre || '') + ' ' +
                (u.apellido || '')
            ).trim() || 'Usuario'
        },

        nombreRol() {
            const rol = this.$store.getters.obtenerRol

            if (rol && typeof rol === 'object') {
                return rol.nombre || 'Usuario'
            }

            return rol || 'Usuario'
        }
    },

    created() {
        const datos = localStorage.getItem('usuario')

        if (datos) {
            try {
                this.usuario = JSON.parse(datos)
            } catch (error) {
                this.usuario = {}
            }
        }

        // ANTES DE CAMBIAR DE RUTA
        this.$router.beforeEach((to, from, next) => {

            if (to.path !== from.path) {
                this.loadingRuta = true
            }

            next()
        })

        // DESPUÉS DE CAMBIAR DE RUTA
        this.$router.afterEach(() => {

            setTimeout(() => {
                this.loadingRuta = false
            }, 2000)

        })

        // SI OCURRE UN ERROR DE NAVEGACIÓN
        this.$router.onError(() => {
            this.loadingRuta = false
        })
    },

    methods: {

        async cerrarSesion() {
            try {
                await this.$store.dispatch('logout')
            } catch (error) {
                console.error('Error al cerrar sesión:', error)
            } finally {
                this.$router.replace('/')
            }
        }

    }
}
</script>

<style scoped>

/* CONTENEDOR GENERAL */
.sistema-inventario {
    min-height: 100vh;
    background: #EAF1FA;
}

/* BARRA SUPERIOR */
.barra-superior {
    border: 2px solid #C7DFF8;
    border-radius: 0 0 18px 18px;
    padding: 0 35px;
    z-index: 10;
}

.logo-institucional {
    margin-left: 55px;
    display: flex;
    align-items: center;
}

.titulo-sistema {
    color: #102F60;
    font-size: 28px;
    font-weight: 700;
    line-height: 1.3;
    margin-left: 20px;
}

/* MENÚ LATERAL */
.menu-lateral {
    border-right: 2px solid #D7E6F8 !important;
}

.contenido-menu {
    min-height: 100%;
    display: flex;
    flex-direction: column;
    padding: 25px 15px 30px;
}

.perfil-usuario {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 5px 0 30px;
}

.nombre-usuario {
    color: #123568;
    font-size: 20px;
    font-weight: 700;
    margin-top: 12px;
    text-align: center;
}

.rol-usuario {
    color: #456C9A;
    font-size: 21px;
    text-align: center;
}

.separador-menu {
    border-color: #C8DDF7 !important;
    margin: 0 15px 35px;
}

.titulo-menu {
    color: #55779C;
    font-size: 15px;
    font-weight: 700;
    padding: 0 17px;
    margin-bottom: 18px;
}

/* OPCIONES */
.lista-opciones {
    padding: 0;
}

.opcion-menu {
    min-height: 78px;
    border-radius: 25px;
    margin-bottom: 10px;
    padding: 0 10px;
    color: #123568;
}

.opcion-menu .v-icon {
    color: #174D7D;
}

.opcion-menu .v-list-item__title {
    font-size: 15px;
    font-weight: 300;
}

/* OPCIÓN ACTIVA */
.opcion-menu.menu-activo {
    background: #D2E5FC !important;
    border-left: 7px solid #17629A;
    color: #0D356D !important;
}

.opcion-menu.menu-activo .v-list-item__title {
    font-weight: 700;
}

.opcion-menu.menu-activo .v-icon {
    color: #104E83;
}

/* PIE DEL MENÚ */
.pie-menu {
    padding: 15px 15px 0;
}

.pie-menu .v-divider {
    border-color: #C8DDF7;
}

.texto-pie {
    font-size: 16px;
    color: #244C7A;
    white-space: nowrap;
}

.version-pie {
    font-size: 17px;
    color: #52749A;
    margin-top: 10px;
}

/* CONTENIDO PRINCIPAL */
.fondo-principal {
    background: #EAF1FA;
}

.contenedor-principal {
    min-height: calc(100vh - 110px);
    padding: 35px 30px;
}

/* RESPONSIVE */
@media (max-width: 960px) {

    .barra-superior {
        padding: 0 10px;
    }

    .logo-institucional {
        margin-left: 10px;
    }

    .titulo-sistema {
        font-size: 18px;
        margin-left: 10px;
    }

    .contenedor-principal {
        padding: 20px 12px;
    }

}

@media (max-width: 600px) {

    .barra-superior {
        height: 85px !important;
    }

    .logo-institucional .v-icon {
        font-size: 40px !important;
    }

    .titulo-sistema {
        font-size: 14px;
    }

    .contenedor-principal {
        padding: 12px;
    }

}

/* OVERLAY DE CARGA */
.contenido-cargando {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.texto-cargando {
    margin-top: 20px;
    font-size: 20px;
    font-weight: 700;
    color: #1D324A;
    letter-spacing: 1px;
}

</style>
