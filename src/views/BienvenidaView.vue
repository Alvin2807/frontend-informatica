
<template>
    <v-card flat class="bienvenida">

        <!-- ILUSTRACIÓN -->
        <v-icon size="155" color="#164D82">
            mdi-printer
        </v-icon>

        <!-- BIENVENIDA -->
        <div class="titulo-bienvenida">
            ¡Bienvenido al Sistema de Inventario de Insumos V2.0!
        </div>


        <v-divider class="separador" />

        <!-- CITA BÍBLICA -->
        <div class="cita-container">

            <v-icon
                size="38"
                color="#2875B5"
                class="mb-3"
            >
                mdi-format-quote-open
            </v-icon>

            <div class="titulo-cita">
                Palabra de Dios
            </div>

            <div class="texto-cita">
                {{ cita.texto }}
            </div>

            <div class="referencia-cita">
                {{ cita.referencia }}
            </div>

        </div>


    </v-card>
</template>

<script>
export default {
    name: 'BienvenidaView',

    data() {
        return {

            cita: {},

            citasBiblicas: [

                {
                    texto: 'Todo lo puedo en Cristo que me fortalece.',
                    referencia: 'Filipenses 4:13'
                },

                {
                    texto: 'Jehová es mi pastor; nada me faltará.',
                    referencia: 'Salmos 23:1'
                },

                {
                    texto: 'Confía en Jehová con todo tu corazón.',
                    referencia: 'Proverbios 3:5'
                },

                {
                    texto: 'El Señor es mi luz y mi salvación; ¿de quién temeré?',
                    referencia: 'Salmos 27:1'
                },

                {
                    texto: 'Esfuérzate y sé valiente; no temas ni desmayes.',
                    referencia: 'Josué 1:9'
                },

                {
                    texto: 'Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.',
                    referencia: 'Eclesiastés 3:1'
                },

                {
                    texto: 'El amor es sufrido, es benigno.',
                    referencia: '1 Corintios 13:4'
                },

                {
                    texto: 'Porque nada hay imposible para Dios.',
                    referencia: 'Lucas 1:37'
                },

                {
                    texto: 'Encomienda a Jehová tu camino, y confía en él.',
                    referencia: 'Salmos 37:5'
                },

                {
                    texto: 'Mas buscad primeramente el reino de Dios y su justicia.',
                    referencia: 'Mateo 6:33'
                },

                {
                    texto: 'No nos cansemos, pues, de hacer bien.',
                    referencia: 'Gálatas 6:9'
                },

                {
                    texto: 'La paz os dejo, mi paz os doy.',
                    referencia: 'Juan 14:27'
                },

                {
                    texto: 'Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.',
                    referencia: 'Salmos 46:1'
                },

                {
                    texto: 'Y todo lo que hagáis, hacedlo de corazón, como para el Señor.',
                    referencia: 'Colosenses 3:23'
                },

                {
                    texto: 'El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.',
                    referencia: 'Salmos 91:1'
                }

            ]
        }
    },

    created() {
        this.seleccionarCita()
    },

    methods: {

        seleccionarCita() {

            const indice = Math.floor(
                Math.random() * this.citasBiblicas.length
            )

            this.cita = this.citasBiblicas[indice]

        }

    }
}
</script>

<style scoped>

.bienvenida {
    min-height: calc(100vh - 185px);
    border-radius: 25px;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 35px;
}

.circulo-fondo {
    width: 190px;
    height: 150px;
    border-radius: 30px;
    background: #E0EDFC;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 25px;
}

.titulo-bienvenida {
    font-size: 35px;
    font-weight: 700;
    color: #123568;
}

.subtitulo-bienvenida {
    font-size: 20px;
    color: #52749A;
    margin-top: 10px;
}

.separador {
    width: 65%;
    margin: 30px 0;
    border-color: #D4E4F5;
}

.cita-container {
    max-width: 750px;
    padding: 25px 35px;
    background: #F0F6FF;
    border-radius: 20px;
}

.titulo-cita {
    font-size: 20px;
    font-weight: 700;
    color: #174D7D;
    margin-bottom: 18px;
}

.texto-cita {
    font-size: 24px;
    font-style: italic;
    color: #25466D;
    line-height: 1.6;
}

.referencia-cita {
    font-size: 20px;
    font-weight: 700;
    color: #17629A;
    margin-top: 20px;
}

.mensaje-inferior {
    font-size: 18px;
    color: #52749A;
    margin-top: 35px;
}

@media (max-width: 600px) {

    .titulo-bienvenida {
        font-size: 27px;
    }

    .texto-cita {
        font-size: 19px;
    }

    .cita-container {
        padding: 20px;
    }

}

</style>
