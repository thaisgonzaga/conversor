<script setup>
import { ref, computed, onMounted } from 'vue';
import { getRates } from '@/services/currencyService';

const rates = ref({});
const valor = ref('');
const unidadeOrigem = ref('');
const unidadeDestino = ref('');
const resultado = ref(null);

const abaAtiva = ref('tempo'); // tempo | temperatura | moeda

const trocar = () => {
  const temp = unidadeOrigem.value;
  unidadeOrigem.value = unidadeDestino.value;
  unidadeDestino.value = temp;

  if (resultado.value !== null) {
        valor.value = resultado.value;
    }
};

const converter = () => {
    const v = Number(valor.value);

    if (!v) return;

    if (abaAtiva.value === 'tempo') {
        resultado.value = resultadoConvertidoTempo.value;
    } else if (abaAtiva.value === 'temperatura') {
        resultado.value = resultadoConvertidoTemperatura.value;
    } else if (abaAtiva.value === 'moeda') {
        resultado.value = resultadoConvertidoMoeda.value;
    }
};

const resultadoConvertidoTempo = computed(() => {
    const v = Number(valor.value);

    if (unidadeOrigem.value === 'horas' && unidadeDestino.value === 'minutos') {
        return v * 60;
    } else if (unidadeOrigem.value === 'horas' && unidadeDestino.value === 'segundos') {
        return v * 3600;
    } else if (unidadeOrigem.value === 'minutos' && unidadeDestino.value === 'horas') {
        return v / 60;
    } else if (unidadeOrigem.value === 'minutos' && unidadeDestino.value === 'segundos') {
        return v * 60;
    } else if (unidadeOrigem.value === 'segundos' && unidadeDestino.value === 'horas') {
        return v / 3600;
    } else if (unidadeOrigem.value === 'segundos' && unidadeDestino.value === 'minutos') {
        return v / 60;
    } else {
        return v; // Se as unidades forem iguais, retorna o mesmo valor
    }   
})

const resultadoConvertidoTemperatura = computed(() => {
    const v = Number(valor.value);

    if (unidadeOrigem.value === 'celsius' && unidadeDestino.value === 'fahrenheit') {
        return (v * 1.8) + 32;
    } else if (unidadeOrigem.value === 'celsius' && unidadeDestino.value === 'kelvin') {
        return v + 273.15;
    } else if (unidadeOrigem.value === 'fahrenheit' && unidadeDestino.value === 'celsius') {
        return (v - 32) / 1.8;
    } else if (unidadeOrigem.value === 'kelvin' && unidadeDestino.value === 'celsius') {
        return v - 273.15;
    } else if (unidadeOrigem.value === 'fahrenheit' && unidadeDestino.value === 'kelvin') {
        return ((v - 32) / 1.8) + 273.15;
    } else if (unidadeOrigem.value === 'kelvin' && unidadeDestino.value === 'fahrenheit') {
        return ((v - 273.15) * 1.8) + 32;
    } else {
        return v; // Se as unidades forem iguais, retorna o mesmo valor
    }
})

const carregarTaxas = async () => {
    try{
        const data = await getRates();
        rates.value = data.rates;
    } catch (error) {
        console.error('Erro ao carregar taxas de câmbio:', error);  
    }
}

const resultadoConvertidoMoeda = computed (() => {
    const v = Number(valor.value);
    if (unidadeOrigem.value && unidadeDestino.value && rates.value) {
        const taxaOrigem = rates.value[unidadeOrigem.value];
        const taxaDestino = rates.value[unidadeDestino.value];
        if (taxaOrigem && taxaDestino) {
            return (v / taxaOrigem) * taxaDestino;
        }
    }
    return v; // Se as unidades forem iguais ou se as taxas não estiverem disponíveis, retorna o mesmo valor
})

onMounted(() => {
    carregarTaxas();
})


</script>

<template>
<div class="container">

  <!-- Tabs -->
  <div class="tabs">
    <button :class="{ active: abaAtiva === 'tempo' }" @click="abaAtiva = 'tempo'">Tempo</button>
    <button :class="{ active: abaAtiva === 'temperatura' }" @click="abaAtiva = 'temperatura'">Temperatura</button>
    <button :class="{ active: abaAtiva === 'moeda' }" @click="abaAtiva = 'moeda'">Moeda</button>
  </div>

  <!-- Card -->
  <div class="card">

    <!-- PAY -->
    <div class="box">
      <span>De</span>
      <input v-model="valor" type="number" />

      <select v-model="unidadeOrigem">
        <template v-if="abaAtiva === 'tempo'">
          <option value="segundos">Segundos</option>
          <option value="minutos">Minutos</option>
          <option value="horas">Horas</option>
        </template>

        <template v-if="abaAtiva === 'temperatura'">
          <option value="celsius">Celsius</option>
          <option value="fahrenheit">Fahrenheit</option>
          <option value="kelvin">Kelvin</option>
        </template>

        <template v-if="abaAtiva === 'moeda'">
          <option value="USD">USD</option>
          <option value="BRL">BRL</option>
          <option value="EUR">EUR</option>
        </template>
      </select>
    </div>

    <!-- BOTÃO TROCA -->
    <div class="swap-btn" @click="trocar">⇅</div>

    <!-- RECEIVE -->
    <div class="box">
      <span>Para</span>
      <select v-model="unidadeDestino">
        <template v-if="abaAtiva === 'tempo'">
          <option value="segundos">Segundos</option>
          <option value="minutos">Minutos</option>
          <option value="horas">Horas</option>
        </template>

        <template v-if="abaAtiva === 'temperatura'">
          <option value="celsius">Celsius</option>
          <option value="fahrenheit">Fahrenheit</option>
          <option value="kelvin">Kelvin</option>
        </template>

        <template v-if="abaAtiva === 'moeda'">
          <option value="USD">USD</option>
          <option value="BRL">BRL</option>
          <option value="EUR">EUR</option>
        </template>
      </select>
    </div>

    <div class="result-card">
      <p class="resultado">
        {{ resultado !== null ? resultado : '0' }}
      </p>
    </div>

    <!-- BOTÃO -->
    <button class="action-btn" @click="converter">
      {{
        abaAtiva === 'tempo'
          ? 'Converter Tempo'
          : abaAtiva === 'temperatura'
          ? 'Converter Temperatura'
          : 'Converter Moeda'
      }}
    </button>
  </div>
</div>

</template> 

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 40px;
  font-family: Arial, sans-serif;
}

.tabs {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.tabs button {
  background: none;
  border: none;
  color: #888;
  font-weight: bold;
  cursor: pointer;
}

.tabs .active {
  color: black;
}

.card {
  width: 320px;
  background: #f5f5f5;
  padding: 20px;
  border-radius: 20px;
}

.box {
  background: white;
  padding: 15px;
  border-radius: 15px;
  margin-bottom: 10px;
}

.box span {
  font-size: 12px;
  color: #888;
}

.box input {
  width: 100%;
  font-size: 22px;
  border: none;
  outline: none;
}

.box select {
  width: 100%;
  border: none;
  margin-top: 10px;
}

.result-card {
  padding: 15px 0;
  margin-bottom: 15px;
  text-align: center;
}

.summary {
  font-size: 14px;
  color: #555;
  margin-bottom: 8px;
}

.resultado {
  font-size: 24px;
  font-weight: bold;
  margin: 0;
  color: #222;
}

.swap-btn {
  text-align: center;
  margin: 10px 0;
  cursor: pointer;
}

.action-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(to right, #4facfe, #00f2fe);
  color: white;
  font-weight: bold;
  cursor: pointer;
}
</style>