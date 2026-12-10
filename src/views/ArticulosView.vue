<template>
    <v-container fluid class="fondo-formulario">
        <v-card
            class="mx-auto formulario-modelo"
            elevation="0"
            rounded="lg"
        >
            <v-card-title class="encabezado-formulario">
                <v-icon color="grey" class="mr-3">mdi-cube</v-icon>
                Registrar nuevo artículo
                <v-spacer></v-spacer>
                <v-btn
                    color="green"
                    large
                    outlined
                    text
                    class="white--text elevation-0"
                    :disabled="btnEditar"
                    v-if="soloLectura && editedItem.tiene_solicitud === 'NO'"
                    @click="activarEdicion"
                >
                    <v-icon>md mdi-pencil</v-icon>
                    Editar
                </v-btn>
               
                <v-btn 
                    color="red"
                    large
                    text
                    outlined
                    class="white--text elevation-0 mx-3"
                    :disabled="btnEliminar"
                    v-if="soloLectura && editedItem.tiene_solicitud === 'NO'"
                    @click="eliminar()"
                >
                    Eliminar
                    <v-icon>mdi-delete</v-icon>
                </v-btn>
            </v-card-title>

            <v-card-text>
                <div class="textoCampos mt-3">
                    <small>Campos Obligatorios *</small>
                </div>
                <v-form ref="validacion">
                    <v-row class="mt-3">
                        <v-col
                            cols="12"
                            sm="3"
                        >
                            <v-text-field
                                v-model="editedItem.codigo"
                                label="Código *"
                                outlined
                                dense
                                autocomplete="off"
                                color="#1D324A"
                                :rules="reglas.campoObligatorio"
                                clearable
                                :class="campoModificado('codigo') ? 'campo-modificado' : ''"
                                :readonly="soloLectura"
                                @input="editedItem.codigo = (editedItem.codigo || '').toUpperCase(); detectarCambios()"
                            >
                            </v-text-field>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="5"
                        >
                            <v-text-field
                                v-model="editedItem.modelo_insumo"
                                label="Descripción *"
                                outlined
                                dense
                                color="#1D324A"
                                autocomplete="off"
                                clearable
                                :readonly="soloLectura"
                                :class="campoModificado('modelo_insumo') ? 'campo-modificado' : ''"
                                @input="editedItem.modelo_insumo = (editedItem.modelo_insumo || '').toUpperCase(); detectarCambios()"
                                :rules="reglas.campoObligatorio"
                            >
                            </v-text-field>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="4"
                        >
                            <v-autocomplete
                                v-model="editedItem.fk_categoria"
                                label="Seleccione una categoría *"
                                :items="categorias"
                                item-text="categoria"
                                item-value="id_categoria"
                                dense
                                autocomplete="off"
                                color="#1D324A"
                                outlined
                                :rules="reglas.campoObligatorio"
                                no-data-text="No se encontro ninguna categoría"
                                :readonly="soloLectura"
                                :class="campoModificado('fk_categoria') ? 'campo-modificado' : ''"
                                @input="detectarCambios"
                            >
                            </v-autocomplete>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="4"
                        >
                            <v-autocomplete
                                v-model="editedItem.fk_marca"
                                label="Seleccione una marca *"
                                :items="marcas"
                                item-text="marca"
                                item-value="id_marca"
                                dense
                                autocomplete="off"
                                color="#1D324A"
                                outlined
                                :rules="reglas.campoObligatorio"
                                no-data-text="No se encontro ninguna marca"
                                :readonly="soloLectura"
                                @input="detectarCambios"
                                :class="campoModificado('fk_marca') ? 'campo-modificado' : ''"
                                @change="listarModelos(editedItem.fk_marca)"
                            >
                            </v-autocomplete>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="4"
                        >
                            <v-autocomplete
                                v-model="editedItem.fk_modelo"
                                label="Seleccione un modelo *"
                                :items="modelos"
                                item-text="modelo"
                                item-value="id_modelo"
                                autocomplete="off"
                                color="#1D324A"
                                outlined
                                dense
                                :rules="reglas.campoObligatorio"
                                no-data-text="No se encontron ningún modelo"
                                :readonly="soloLectura"
                                :class="campoModificado('fk_modelo') ? 'campo-modificado' : ''"
                                @input="detectarCambios"
                            >
                            </v-autocomplete>
                        </v-col>

                        <v-col
                           cols="12"
                           sm="4"
                        >
                            <v-autocomplete
                                v-model="editedItem.fk_color"
                                label="Seleccione un color"
                                :items="colores"
                                item-text="color"
                                item-value="id_color"
                                autocomplete="off"
                                outlined
                                dense
                                color="#1D324A"
                                no-data-text="No se encontro ningún color"
                                :readonly="soloLectura"
                                @input="detectarCambios"
                                :class="campoModificado('fk_color') ? 'campo-modificado' : ''"
                            >
                            </v-autocomplete>
                        </v-col>

                        <v-col
                            cols="12"
                            sm="12"
                        >
                            <v-textarea
                                v-model="editedItem.detalle"
                                label="Detalle de uso del insumo"
                                dense
                                outlined
                                counter="100"
                                maxlength="100"
                                autocomplete="off"
                                color="#1D324A"
                                no-resize
                                rows="2"
                                :rules="rulesDetalle"
                                :readonly="soloLectura"
                                :class="campoModificado('detalle') ? 'campo-modificado' : ''"
                                @input="editedItem.detalle = (editedItem.detalle || '').charAt(0).toLocaleUpperCase() + (editedItem.detalle || '').slice(1).toLocaleLowerCase(); detectarCambios()"
                            >

                            </v-textarea>

                        </v-col>
                    </v-row>

                    <v-alert
                        type="info"
                        dense
                        text
                        v-if="modoEdicion && soloLectura"
                    >
                        <v-icon left color="info">mdi-eye</v-icon>
                            **Modo de lectura:** Está visualizando un artículo. Para modificarlo, presione el botón Editar.

                    </v-alert>
                    <!-- MODO DE EDICIÓN -->
                    <v-alert
                        v-if="modoEdicion && !soloLectura"
                            type="success"
                            dense
                            text
                            outlined
                            class="mt-3"
                    >
                        <v-icon left>mdi-pencil</v-icon>
                        Modo de edición: Ahora puede modificar los campos del artículo. Recuerde guardar los cambios.
                    </v-alert>

                </v-form>
            </v-card-text>

            <v-card-actions class="acciones-boton pa-3">
                <v-btn
                    color="green"
                    class="white--text"
                    x-large
                    :disabled="!hayCambios"
                    v-if="modoEdicion"
                    @click="guardarCambios()"
                >
                    Guardar Cambios
                </v-btn>
                <v-btn
                    color="#1D324A"
                    dark
                    x-large
                    @click="registrar()"
                >
                    registrar
                </v-btn>
                <v-btn
                    color="red"
                    class="white--text"
                    x-large
                    @click="borrar()"
                >
                    borrar
                </v-btn>
            </v-card-actions>

             <!-- TABLA DE REGISTROS -->
                <v-row class="mt-4">
                    <v-col cols="12">

                        <v-card outlined class="tabla-registros">

                            <!-- ENCABEZADO -->
                            <v-card-title class="titulo-tabla">
                                <v-icon color="white" left>
                                    mdi-format-list-bulleted-square
                                </v-icon>
                                Registros de Artículos
                            </v-card-title>

                            <!-- TABLA -->
                            
                            <v-toolbar flat>
                                <v-row class="mt-4" align="center">

                                    <v-col cols="12" sm="9">
                                        <v-text-field
                                            v-model="buscarArticulo"
                                            color="#1D324A"
                                            autocomplete="off"
                                            dense
                                            outlined
                                            label="Buscar artículo por código o descripción"
                                            prepend-inner-icon="mdi-magnify"
                                            clearable
                                            hide-details
                                            @input="buscarArticulo = (buscarArticulo || '').toUpperCase()"
                                            @keyup.enter="buscarEnTabla"
                                        >
                                        </v-text-field>
                                    </v-col>

                                    <v-col cols="12" sm="3">
                                        <v-btn
                                            color="#1D324A"
                                            dark
                                            outlined
                                            rounded
                                            block
                                            elevation="0"
                                            @click="buscarEnTabla"
                                        >
                                            <v-icon left>mdi-magnify</v-icon>
                                            Buscar
                                        </v-btn>
                                    </v-col>

                                </v-row>
                            </v-toolbar>


                            <v-data-table
                                :headers="headersDetalle"
                                :items-per-page="5"
                                :items="articulos"
                                :loading="cargando"
                                loading-text="Cargando artículos"
                                class="elevation-0"
                                no-data-text="No hay registros disponibles"
                                :footer-props="{
                                    'items-per-page-text': 'Registros por página:',
                                    'items-per-page-options': [5, 10, 15, 20]
                                }"
                            >

                                <!-- NUMERACIÓN -->
                                <template v-slot:[`item.no`]="{ index }">
                                    {{ index + 1 }}
                                </template>

                                <!-- ACCIONES -->
                                <template v-slot:[`item.acciones`]="{item}">

                                    <v-btn
                                        color="error"
                                        large
                                        text
                                        v-if="item.tiene_solicitud === 'NO'"
                                        @click="eliminarDetalle(item)"
                                    >
                                        <v-icon large>mdi-delete</v-icon>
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

        </v-card>

    </v-container>
</template>
<script>
import Api from '@/Api';
export default {
    data() {
        return {
            soloLectura:false,
            btnEditar:true,
            btnEliminar:true,
            cargandoEditar:false,
            cargando: true,
            hayCambios:false,
            modoEdicion:false,
            editedIndex:-1,
            buscarArticulo:'',
            originalItem:{},
            editedItem:{
                codigo:'',
                modelo_insumo:'',
                fk_marca:'',
                fk_categoria:'',
                fk_modelo:'',
                fk_color:'',
                detalle:''
            },
            reglas:{
                campoObligatorio:[
                     v => !!v || 'Campo obligatorio.'
                ],
            },

            categorias:[],
            marcas:[],
            modelos:[],
            colores:[],
            articulos:[],
            rulesDetalle: [v => !v || v.length <= 100 || 'Máximo 100 caracteres'],
            headersDetalle: [
                { text: 'N°', value: 'no' },
                { text: 'Código', value: 'codigo' },
                { text: 'Descripción', value: 'modelo_insumo' },
                { text: 'Categoría', value: 'categoria' },
                { text: 'Ver | Eliminar', value: 'acciones', sortable: false }
            ],
        }
    },

    computed: {
        
    },

    mounted() {
        this.listarCategorias()
        this.listarMarcas()
        this.listarcolores()
        this.listarArticulos()
    },

    methods: {
        async listarCategorias(){
            const respuesta = await Api.get('/categorias')
            this.categorias = respuesta.data.data || respuesta.data
            return
        },

        async listarMarcas(){
            const respuesta = await Api.get('/marcas')
            this.marcas = respuesta.data.data || respuesta.data
            return
        },

        async listarModelos(fk_marca) {
            if (fk_marca !== null) {
                const respuesta = await Api.get('mostrar_modelos_con_marcas/' + fk_marca)
                this.modelos = respuesta.data.data || respuesta.data;
            
            } else {
                this.editedItem.fk_modelo
                this.modelos = []
                return
            }
    
        },

        async listarcolores(){
            const respuesta = await Api.get('colores')
            this.colores = respuesta.data.data || respuesta.data
            return
        },

        async listarArticulos() {
            this.cargando = true

            try {
                const respuesta = await Api.get('articulos')

                this.articulos = respuesta.data.data || []

            } catch (error) {
                this.$swal({
                    icon: 'error',
                    title: 'Error',
                    text: error.response?.data?.mensaje || 'No fue posible cargar los artículos.'
                })
            } finally {
                this.cargando = false
            }
        },

        limpiarCampos() {
            this.$refs.validacion.resetValidation()

            this.editedItem = {
                codigo: '',
                fk_marca: null,
                fk_categoria: null,
                fk_modelo: null,
                modelo_insumo: '',
                fk_color: null,
                detalle: ''
            }
        },

        borrar(){
            this.cargandoEditar = true
            setTimeout(()=>{
                this.cargandoEditar = false
                this.limpiarCampos()
                this.limpiarCambios()
            },2000)
        },

        
        async verArticulo(item) {

            this.limpiarCampos()

            this.cargandoEditar = true
            this.soloLectura = true
            this.hayCambios = false
            this.modoEdicion = true
            this.btnEditar = true
            this.btnEliminar = true

            try {

                this.editedIndex = this.articulos.indexOf(item)

                this.editedItem = Object.assign({}, item)
                this.originalItem = Object.assign({}, item)

                this.editedItem.fk_marca = Number(item.id_marca)

                
                await this.listarModelos(this.editedItem.fk_marca)

                
                this.editedItem.fk_modelo = Number(item.fk_modelo)
                this.editedItem.fk_color = item.fk_color

                
                this.editedItem.tiene_solicitud = item.tiene_solicitud

                this.btnEditar = false
                this.btnEliminar = false

            } catch (error) {
                this.$swal({
                    icon: 'error',
                    title: 'Error', 
                    text: 'Error al cargar el artículo:', error,
                    showConfirmButton:false,
                    timer:2000
                })

            } finally {

                this.cargandoEditar = false

            }
        },


        detectarCambios() {

            if (!this.modoEdicion || this.soloLectura) return

            this.hayCambios =
                this.editedItem.codigo !== this.originalItem.codigo ||
                this.editedItem.modelo_insumo !== this.originalItem.modelo_insumo ||
                Number(this.editedItem.fk_categoria) !== Number(this.originalItem.fk_categoria) ||
                Number(this.editedItem.fk_marca) !== Number(this.originalItem.id_marca) ||
                Number(this.editedItem.fk_modelo) !== Number(this.originalItem.fk_modelo) ||
                Number(this.editedItem.fk_color || 0) !== Number(this.originalItem.fk_color || 0) ||
                (this.editedItem.detalle || '') !== (this.originalItem.detalle || '')
        },
        
        async registrar() {

            const validar = this.$refs.validacion.validate()

            if (!validar) {
                return
            }

            this.cargandoEditar = true

            try {

                const respuesta = await Api.post('articulos', this.editedItem)

                if (respuesta.data.ok === true) {

                    this.$swal({
                        icon: 'success',
                        title: '¡Genial!',
                        text: respuesta.data.mensaje,
                        timer: 2000,
                        showConfirmButton: false
                    })

                    await this.listarArticulos()
                    this.limpiarCampos()
                   
                }

            } catch (error) {

                this.$swal({
                    icon: 'error',
                    title: 'Error',
                    text: error.response?.data?.mensaje || 'No fue posible registrar el artículo.',
                    timer: 2000,
                    showConfirmButton: false
                })

            } finally {
                this.cargandoEditar = false
            }
        },


        buscarEnTabla() {

            if (!this.buscarArticulo || !this.buscarArticulo.trim()) {

                this.$swal({
                    icon: 'warning',
                    title: 'Atención',
                    text: 'Ingrese un código o descripción para buscar.'
                })


                return
            }

           
            
            const busqueda = this.buscarArticulo.trim().toUpperCase()

            const articulo = this.articulos.find(item =>

                (item.codigo || '').toUpperCase().includes(busqueda) ||

                (item.modelo_insumo || '').toUpperCase().includes(busqueda)
               
                

            )

            if (!articulo) {

                this.$swal({
                    icon: 'warning',
                    title: 'No encontrado',
                    text: 'No se encontró ningún artículo.'
                })

                return
            }

            this.verArticulo(articulo)
            this.buscarArticulo = ''

        },

        activarEdicion(){
            this.cargandoEditar = true
            setTimeout(()=>{
                 this.soloLectura = false
                 this.cargandoEditar = false
            },2000);
           
        },


        campoModificado(campo) {

            if (!this.modoEdicion || this.soloLectura) {
                return false
            }

            let original = campo === 'fk_marca'
                ? this.originalItem.id_marca
                : this.originalItem[campo]

            let actual = this.editedItem[campo]

            const numericos = [
                'fk_categoria',
                'fk_marca',
                'fk_modelo',
                'fk_color'
            ]

            if (numericos.includes(campo)) {
                actual = actual == null || actual === '' ? null : Number(actual)
                original = original == null || original === '' ? null : Number(original)
            }

            return (actual ?? '') !== (original ?? '')

        },

        limpiarCambios() {
            // Cerrar los modos de lectura y edición
            this.modoEdicion = false;
            this.soloLectura = false;

            // Limpiar los colores de los campos
            this.camposModificados = {};

            // Limpiar el formulario
            this.editedItem = {
                fk_marca: null,
                modelo: ''
            };
        },

        async guardarCambios(){
            const valido = this.$refs.validacion.validate()

            if (!valido) {
                return
            }

                this.cargandoEditar = true
            try {
                
                const respuesta = await Api.put('editar_articulo', this.editedItem)

                if (respuesta.data.ok === true) {
                    
                    this.$swal({
                        icon:'success',
                        title:'Genial!',
                        text:respuesta.data.mensaje,
                        timer:2000,
                        showConfirmButton:false
                    })

                    await this.listarArticulos()
                    this.limpiarCampos()
                    this.limpiarCambios()
                }
            } catch (error) {

                if (error.response) {
                    
                    this.$swal({
                        icon:'error',
                        title:'Error',
                        text: this.error.response.data.mensaje,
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

        async eliminar() {

            this.cargandoEditar = true;

            setTimeout(async () => {

                this.cargandoEditar = false;

                const result = await this.$swal.fire({
                    title: "¿Estás seguro de eliminar este artículo?",
                    text: "¡No podrás revertir esta acción!",
                    icon: "warning",
                    showCancelButton: true,

                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",

                    confirmButtonText: "Sí, eliminar",
                    cancelButtonText: "Cancelar",

                    allowOutsideClick: false,
                    allowEscapeKey: false,

                    customClass: {
                        confirmButton: 'texto-blanco',
                        cancelButton: 'texto-blanco'
                    }
                });

                // Si presiona cancelar, no continúa
                if (!result.isConfirmed) {
                    return;
                }

                try {

                    const respuesta = await Api.delete('eliminar_articulo', {
                        data: {
                            id_articulo: this.editedItem.id_articulo
                        }
                    });

                    this.$swal.fire({
                        icon: 'success',
                        title: '¡Genial!',
                        text: respuesta.data.mensaje,
                        showConfirmButton: false,
                        timer: 2000
                    });

                    await this.listarArticulos();
                    this.limpiarCambios();
                    this.limpiarCampos();

                } catch (error) {

                    this.$swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: error.response?.data?.mensaje || 'No se pudo eliminar el artículo',
                        showConfirmButton: false,
                        timer: 2000
                    });

                }

            }, 2000);

            }
            
    }


    
}
</script>

<style>
.fondo-formulario {
    background-color: #F0F5FB;
    min-height: 100vh;
    padding: 35px;
}

/* TARJETA DEL FORMULARIO */
.formulario-modelo {
    border: 1px solid #D5E4F4 !important;
    border-radius: 18px !important;
    background-color: #FFFFFF;
    overflow: hidden;

    box-shadow:
        0 4px 15px rgba(23, 77, 125, 0.08),
        0 1px 3px rgba(23, 77, 125, 0.05) !important;

    position: relative;
}

/* BORDE SUPERIOR DECORATIVO */
.formulario-modelo::before {
    content: "";
    display: block;
    height: 5px;
    width: 100%;
    background: linear-gradient(
        90deg,
        #174D7D,
        #5BA6E0,
        #D2E7FA
    );
}

/* ENCABEZADO */
.encabezado-formulario {
    background-color: #FFFFFF;
    color: #173B65;
    font-size: 20px;
    font-weight: 600;
    padding: 22px 25px;

    border-bottom: 1px solid #E1EAF4;
}

/* ICONO */
.icono-encabezado {
    width: 45px;
    height: 45px;
    background-color: #E8F2FD;
    border: 1px solid #D2E5F8;
    border-radius: 12px;

    display: flex;
    justify-content: center;
    align-items: center;

    margin-right: 14px;
}

/* TEXTO */
.titulo-formulario {
    font-size: 20px;
    font-weight: 600;
    color: #173B65;
}

/* CUERPO */
.contenido-formulario {
    padding: 30px;
}

/* CAMPOS */
.formulario-modelo .v-text-field--outlined fieldset {
    border-color: #C9D8E8;
}

.formulario-modelo .v-text-field--outlined:hover fieldset {
    border-color: #5B91C4;
}

.formulario-modelo .v-text-field--outlined.v-input--is-focused fieldset {
    border-color: #174D7D;
    border-width: 2px;
}

/* BOTÓN EDITAR */
.encabezado-formulario .v-btn {
    border-radius: 8px;
    text-transform: none;
    font-weight: 600;
    letter-spacing: 0;
}

/* RESPONSIVE */
@media (max-width: 600px) {

    .fondo-formulario {
        padding: 12px;
    }

    .encabezado-formulario {
        padding: 15px;
    }

    .contenido-formulario {
        padding: 20px 15px;
    }

    .titulo-formulario {
        font-size: 18px;
    }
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

.textoCampos{
    font-size: 20px;
    color: red;
}

/* BORDE VERDE PARA CAMPOS MODIFICADOS */
.v-input.campo-modificado .v-input__control .v-input__slot fieldset {
    border: 2px solid #4CAF50 !important;
}

/* MANTENER VERDE AL SELECCIONAR EL CAMPO */
.v-input.campo-modificado.v-input--is-focused .v-input__slot fieldset {
    border: 2px solid #4CAF50 !important;
}

/* ETIQUETA VERDE */
.v-input.campo-modificado .v-label {
    color: #4CAF50 !important;
}

.texto-blanco {
    color: #ffffff !important;
}

</style>