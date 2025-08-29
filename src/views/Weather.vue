<script setup>
import WeatherPainel from "../components/WeatherPainel.vue";
import Navbar from "../components/Navbar.vue";
</script>

<template>
  <div class="d-lg-flex d-block text-light">
    <Navbar />
    <WeatherPainel />
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap");

* {
  font-family: "League Spartan", sans-serif;
  background-color: #373737;
}

.login {
  padding: 2rem;
  margin: auto;
}
</style>
