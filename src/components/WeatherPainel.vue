<script setup>
import { ref } from "vue";
import { DotLottieVue } from "@lottiefiles/dotlottie-vue";

const cidade = ref("");
const climaAtual = ref(null);
const previsao = ref([]);
const erro = ref(null);

import { useRoute } from "vue-router";

const route = useRoute();

const API_KEY = "c6d7a2c700765195d461e77dc6cf45f8"; // substitua pela sua

// Buscar clima atual
const fetchClimaAtual = async () => {
  try {
    erro.value = null;
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cidade.value}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    if (!res.ok) throw new Error("Cidade não encontrada");
    climaAtual.value = await res.json();
  } catch (err) {
    erro.value = err.message;
    climaAtual.value = null;
    previsao.value = [];
  }
};

// Buscar previsão de 5 dias
const fetchPrevisao = async () => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cidade.value}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    if (!res.ok) throw new Error("Cidade não encontrada");
    const data = await res.json();

    // Pegar previsões das 12:00 para os próximos 5 dias
    previsao.value = data.list.filter((item) => item.dt_txt.includes("12:00"));
  } catch (err) {
    erro.value = err.message;
    previsao.value = [];
  }
};

// Função principal
const buscarClima = async () => {
  await fetchClimaAtual();
  await fetchPrevisao();
};
</script>

<template>
  <div class="container col-8 p-2">
    <h1 class="mt-4 text-center">Previsão do Tempo</h1>

    <div class="d-flex justify-content-center mt-4">
      <div class="col-lg-6 col-12">
        <input
          v-model="cidade"
          placeholder="Exemplo: São Paulo, Curitiba, Recife, etc."
          @keyup.enter="buscarClima"
          class="form-control col-1"
        />
      </div>
      <button @click="buscarClima" class="btn btn-primary col-lg-3 col-6 mx-2">
        Buscar
      </button>
    </div>
    <div v-if="erro" class="erro text-center mt-4">{{ erro }}</div>

    <div v-else-if="climaAtual" class="container text-center">
      <h2 class="mt-3">Clima em {{ climaAtual.name }}</h2>
      <p>Temperatura: {{ climaAtual.main.temp }} °C</p>
      <p>Descrição: {{ climaAtual.weather[0].description }}</p>
      <p>Umidade: {{ climaAtual.main.humidity }}%</p>
      <p>Vento: {{ climaAtual.wind.speed }} m/s</p>
      <img
        :src="`https://openweathermap.org/img/wn/${climaAtual.weather[0].icon}@2x.png`"
        alt="Ícone do clima"
      />

      <div class="d-flex justify-content-center col-12" v-if="route.path === '/'">
        <RouterLink to="/weather">
          <button class="btn btn-primary col-12" type="button">Ver próximos dias</button>
        </RouterLink>
      </div>

      <div v-if="route.path === '/weather'">
        <h3>Previsão para 5 dias</h3>
        <div class="d-flex flex-wrap justify-content-center">
          <div
            v-for="item in previsao"
            :key="item.dt"
            class="m-2 border col-lg-2 col-6 p-2 rounded"
          >
            <p>{{ new Date(item.dt_txt).toLocaleDateString() }}</p>
            <p>{{ item.main.temp }} °C</p>
            <p>{{ item.weather[0].description }}</p>
            <img
              :src="`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`"
              alt="Ícone"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-3 text-center" v-else>Digite uma cidade para ver a previsão.</div>

    <div
      class="container col-lg-6 col-12 mt-2"
      v-if="!climaAtual && route.path === '/weather'"
    >
      <img src="../assets/weather-animate.svg" alt="" />
    </div>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap");

* {
  font-family: "League Spartan", sans-serif;
  background-color: #373737;
}
.erro {
  color: red;
  margin-top: 10px;
}

.btn-primary {
  border-color: white;
}
.btn-primary:hover {
  background-color: white;
  color: #000;
}

.container{
  min-height: 100vh;
}

input,
input::placeholder {
  color: white;
}
</style>
