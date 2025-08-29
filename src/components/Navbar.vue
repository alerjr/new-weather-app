<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
  <nav class="navbar navbar-expand-lg d-block p-4">
    <div
      class="rounded"
      id="profile"
      style="width: 4rem; height: 4rem; margin: auto; margin-top: 2rem"
    ></div>

    <div style="margin-top: 6rem; padding: 3rem" class="d-lg-block d-none">
      <RouterLink to="/">
        <div class="option d-flex">
          <img src="../assets/home.svg" style="width: 2rem" />
          <div class="m-2">Início</div>
        </div>
      </RouterLink>

      <RouterLink to="/news">
        <div class="option d-flex mt-3">
          <img src="../assets/news.svg" style="width: 2rem" />
          <div class="m-2">Notícias</div>
        </div>
      </RouterLink>

      <RouterLink to="/weather">
        <div class="option d-flex mt-3">
          <img src="../assets/weather.svg" style="width: 2rem" />
          <div class="m-2">Previsão <br />do tempo</div>
        </div>
      </RouterLink>

      <RouterLink to="/new">
        <div class="option d-flex mt-3">
          <img src="../assets/pub.svg" style="width: 2rem" />
          <div class="m-2">Faça suas<br />publicações</div>
        </div>
      </RouterLink>

      <div class="option d-flex mt-3">
        <img src="../assets/about.svg" style="width: 2rem" />
        <div class="m-2">Sobre</div>
      </div>
    </div>

    <div style="margin-top: 6rem; padding: 3rem" class="d-lg-none d-block">
      <button
        class="navbar-toggler mb-3 col-12 d-flex"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <RouterLink to="/">
          <div class="option d-flex">
            <img src="../assets/home.svg" style="width: 2rem" />
            <div class="m-2">Início</div>
          </div>
        </RouterLink>

        <RouterLink to="/news">
          <div class="option d-flex mt-3">
            <img src="../assets/news.svg" style="width: 2rem" />
            <div class="m-2">Notícias</div>
          </div>
        </RouterLink>

        <RouterLink to="/weather">
          <div class="option d-flex mt-3">
            <img src="../assets/weather.svg" style="width: 2rem" />
            <div class="m-2">Previsão <br />do tempo</div>
          </div>
        </RouterLink>

        <RouterLink to="/new">
          <div class="option d-flex mt-3">
            <img src="../assets/pub.svg" style="width: 2rem" />
            <div class="m-2">Faça suas<br />publicações</div>
          </div>
        </RouterLink>

        <div class="option d-flex mt-3">
          <img src="../assets/about.svg" style="width: 2rem" />
          <div class="m-2">Sobre</div>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
#profile {
  background-color: #373737;
}

* {
  color: #838991;
  font-weight: 600;
  font-size: 1rem;
}

.option:hover {
  cursor: pointer;
}

nav {
  background-color: #d9d9d9;
  overflow-y: auto;
}

a {
  text-decoration: none;
}

@media (min-width: 992px) {
  nav {
    min-height: 100vh;
  }
}
</style>
