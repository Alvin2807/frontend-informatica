<template>
   <v-container fluid class="fondo-formulario">
    <v-card
        class="mx-auto formulario-modelo"
        elevation="0"
        rounded="lg"
    >
        <v-card-title class="encabezado-formulario">
            <v-icon color="grey" class="mr-3">mdi-laptop</v-icon>
            Registrar nuevo modelo
            <v-spacer></v-spacer>
            <v-btn color="green" class="white--text elevation-0" :disabled="btnEditar" v-if="soloLectura"
            @click="soloLectura = false"><v-icon>md mdi-pencil</v-icon>editar</v-btn>

            <v-card-text>
                <v-form ref="validacion">
                    <v-row>
                        <v-col
                            cols="12"
                            sm="12"
                        >
                            <v-autocomplete
                                v-model="editedItem.fk_marca"
                                :items="marcas"
                                item-text="marca"
                                item-value="id_marca"
                                dense
                                color="#1D324A"
                                outlined
                                autocomplete="off"
                                label="Seleccione una marca"
                                no-data-text="No se encontro ninguna marca"
                                :rules="reglas.marca"
                                :readonly="soloLectura"
                                @input="detectarCambios"
                            >

                            </v-autocomplete>

                        </v-col>

                        <v-col
                            cols="12"
                            sm="12"
                        >
                            <v-text-field
                                v-model="editedItem.modelo"
                                label="Modelo"
                                autocomplete="off"
                                color="#1D324A"
                                outlined
                                dense
                                :readonly="soloLectura"
                                @input="editedItem.modelo = (editedItem.modelo || '').toUpperCase(); detectarCambios()"
                                :clearable="!soloLectura"
                                :rules="reglas.modelo"
                            >
                            </v-text-field>

                        </v-col>
                    </v-row>

                </v-form>
            </v-card-text>

            <v-card-actions class="acciones-boton pa-3">
                <v-btn
                    color="success"
                    :disabled="!hayCambios"
                    x-large
                    v-if="modoEdicion"
                    @click="guardarCambios()"
                   
                >
                    <v-icon left>mdi-content-save</v-icon>
                    Guardar Cambios
                </v-btn>

                <v-btn 
                    color="#1D324A" 
                    dark
                    x-large
                    @click="registrar()"
                >
                Registrar
                </v-btn>

                <v-btn
                    color="red"
                    class="white--text"
                    x-large
                    @click="borrar()"
                >
                    Borrar
                </v-btn>

            </v-card-actions>

            <v-card-text>
                <v-toolbar flat>
                    <v-col
                        cols="12"
                        sm="12"
                    >
                        <v-text-field
                            v-model="search"
                            color="#1D324A"
                            autocomplete="off"
                            dense
                            label="Buscar"
                            prepend-inner-icon="mdi-magnify"
                            clearable
                            :readonly="soloLectura"
                        >

                        </v-text-field>

                    </v-col>

                </v-toolbar>

                <v-row class="mt-4">
                    <v-col cols="12">
                        <v-card outlined class="tabla-registros">
                            <v-card-title class="titulo-tabla">
                                <v-icon color="white" left>
                                     mdi-format-list-bulleted-square
                                </v-icon>
                                Registros de Modelos de Impresoras
                            </v-card-title>
                            <v-data-table
                                :headers="headers"
                                :items="modelos"
                                loading="cargando"
                                loading-text="Cargando modelos..."
                                no-data-text="No hay modelos registrados"
                                no-results-text="No se encontro el modelo"
                                :items-per-page="5"
                                class="elevation-0"
                                :search="search"
                                :footer-props="{
                                    'items-per-page-text': 'Modelos por página:',
                                    'items-per-page-all-text': 'Todos',
                                    'items-per-page-options': [5, 10, 15, 20, -1]
                                }"
                            >
                                <!-- NUMERACIÓN -->
                                <template v-slot:[`item.no`]="{ index }">
                                    {{ index + 1 }}
                                </template>
                                <template v-slot:top>
                                    <v-alert
                                        v-if="errorModelos"
                                            type="error"
                                            density="compact"
                                            variant="tonal"
                                            class="mb-3"
                                    >
                                        {{ errorModelos }}
                                    </v-alert>
                                </template>
                                <template v-slot:[`item.acciones`]="{item}">
                                    <v-btn
                                        @click="editar(item)"
                                        text
                                        v-if="item.tiene_articulos == 0"
                                    >
                                    <v-icon color="green">md mdi-eye</v-icon>

                                    </v-btn>
                                </template>
                                <template v-slot:[`top`]>
                                    <v-overlay
                                        :value="cargandoEditar"
                                        obsolute
                                        color="white"
                                        opacity="0.8"
                                    >
                                        <v-progress-circular
                                            indeterminate
                                            color="#90A1B9"
                                            size="100"
                                        >
                                        </v-progress-circular>
                                        

                                    </v-overlay>
                                
                                </template>

                            </v-data-table>
                        </v-card>

                    </v-col>

                </v-row>
               
            </v-card-text>

        </v-card-title>

    </v-card>
   </v-container>
    
</template>
<script>
import Api from '@/Api';

export default {
    data() {
        return {
            marcas:[],
            modelos:[],
            errorModelos:null,
            editedIndex:-1,
            cargandoEditar: false,
            btnEditar:true,
            search:'',
            tiene_articulos: 0,
            cargando:true,
            soloLectura:false,
            modoEdicion: false,
            hayCambios:false,
            originalItem:{},
            reglas: {
                marca: [
                    v => !!v || 'Debe seleccionar una marca.'
                ],

                modelo: [
                    v => !!(v && v.trim()) || 'El campo modelo es obligatorio.'
                ]
            },

            headers:[
                {text:'Marca', value:'marca', filterable:false},
                {text:'Modelo', value:'modelo'},
                {text:'Acciones', value:'acciones'}
            ],
            editedItem:{
                fk_marca:'',
                modelo:''
            }
        }
    },

    computed: {
        
    },

    mounted() {
        this.listarMarcas()
        this.listarModelos()
    },

    methods: {
        async listarMarcas(){
            
            try {
                const respuesta = await Api.get('/marcas')
                this.marcas = respuesta.data.data || respuesta.data
            } catch (error) {
                this.$swal({
                    icon: 'error',
                    title: 'Error al cargar marcas',
                    text: error.response?.data?.message || 'No fue posible obtener el listado de marcas.'
        });
            }
        },

        async listarModelos() {

            this.cargando = true
            this.errorModelos = ''

            try {

                const respuesta = await Api.get('/modelos')

                this.modelos = respuesta.data.data || respuesta.data.datos || []

            } catch (error) {

                this.modelos = []
                this.errorModelos = 'No fue posible cargar los modelos.'

            } finally {
                this.cargando = false
            }
        },

        

        async registrar() {

          const valido = this.$refs.validacion.validate()

          if (!valido) {
            return
          }

            this.cargandoEditar = true
            this.errorModelos = ''

          try {
            
            const respuesta = await Api.post('modelos', this.editedItem)
            
            if (respuesta.data.ok === true) {
                this.$swal({
                    icon:'success',
                    title:'Genial!',
                    text: respuesta.data.mensaje,
                    timer:2000,
                    showConfirmButton:false
                })
                

                await this.listarModelos()
                this.limpiarCampos()
            }
          } catch (error) {

            if (error.response) {

                this.errorModelos = error.response.data.mensaje
                
                this.$swal({
                    icon:'error',
                    title:'Error',
                    text: this.errorModelos,
                    showConfirmButton:false,
                    timer:2000
                })
            } else {

                this.$swal({
                    icon:'error',
                    title:'Error',
                    text: ('Error de conexión', error.mensaje),
                    showConfirmButton: false,
                    timer:2000
                })
            }
          } finally {
            
            this.cargandoEditar = false
          }

        },

        editar(item){
                this.cargandoEditar = true
                this.soloLectura = true
                this.hayCambios = false
                this.modoEdicion = true
            
                setTimeout(()=>{
                    this.editedIndex = this.modelos.indexOf(item)
                    this.editedItem = Object.assign({},item)
                    this.originalItem = Object.assign({},item)
                    this.cargandoEditar = false
                    this.btnEditar = false
                    
                },2000)
        },

        detectarCambios() {

            if (!this.modoEdicion || this.soloLectura) return

            this.hayCambios =
            this.editedItem.modelo !== this.originalItem.modelo ||
            this.editedItem.fk_marca !== this.originalItem.fk_marca
        },

        async guardarCambios() {

            const valido = this.$refs.validacion.validate()

            if (!valido) {
                return
            }

            this.cargandoEditar = true
            this.errorModelos = ''

            try {

                const respuesta = await Api.put(
                    'editar_modelo',
                    this.editedItem
                )

                if (respuesta.data.ok === true) {

                    this.$swal({
                        icon: 'success',
                        title: 'Genial!',
                        text: respuesta.data.mensaje,
                        timer: 2000,
                        showConfirmButton: false
                    })

                    await this.listarModelos()
                    this.limpiarCampos()

                }

            } catch (error) {

                if (error.response) {

                    this.errorModelos = error.response.data.mensaje

                    this.$swal({
                        icon: 'error',
                        title: 'Error',
                        text: this.errorModelos,
                        showConfirmButton:false,
                        timer:2000
                    })

                } else {
                    
                    this.$swal({
                        icon:'error',
                        title:'Error',
                        text: ('Error de conexión', error.mensaje),
                        showConfirmButton:false,
                        timer:2000
                    })

                }

            } finally {

                this.cargandoEditar = false

            }

        },

        limpiarCampos(){
            this.$refs.validacion.resetValidation()
            this.$refs.validacion.reset()
        },

        borrar(){
            this.cargandoEditar = true
            setTimeout(()=>{
                this.cargandoEditar = false
                this.limpiarCampos()
            },2000)
        }
       
    },

    

   

   
}
</script>
<style>
.fondo-formulario {
    background-color: white;
    min-height: 100vh;
    padding-top: 40px;
}

.formulario-modelo {
    border: 1px solid #d5dce5;
}

.encabezado-formulario {
    background-color: white;
    color: black;
    font-size: 20px;
    font-weight: 600;
    padding: 20px;
}

.acciones-boton {
    display: flex !important;
    justify-content: flex-end !important;
    width: 100%;
}

.v-data-table thead th {
    font-weight: 900 !important;
    color: #1D324A !important;
    font-size: 15px !important;
}

.acciones-boton {
    display: flex !important;
    justify-content: flex-end !important;
    width: 100%;
}


.tabla-registros {
    border-radius: 8px !important;
    overflow: hidden;
    border-color: #d5e2f0 !important;
}

.titulo-tabla {
    background: #1D324A;
    color: white;
    font-size: 17px;
    font-weight: 600;
    padding: 12px 18px;
}

/* Encabezados */
.tabla-registros >>> thead th {
    background: #e8eef6 !important;
    color: #1D324A !important;
    font-weight: bold !important;
    font-size: 14px !important;
}

/* Filas */
.tabla-registros >>> tbody tr:hover {
    background: #f0f5fb !important;
}

/* Bordes */
.tabla-registros >>> td,
.tabla-registros >>> th {
    border-bottom: 1px solid #d5e0ed !important;
}
</style>


