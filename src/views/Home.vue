<script setup>
// imports
import { ref, onMounted } from "vue";
import Navbar from "../components/Navbar.vue";
import WeatherPainel from "../components/WeatherPainel.vue";
import {
  login,
  logout,
  getCurrentUser,
  createNews,
  fetchHomeNews,
  updateNews,
  deleteNews,
} from "../services/news.js";

// variaveis
const email = ref("");
const password = ref("");
const user = ref(null);
const error = ref(null);
const news = ref([]);
const newsToEdit = ref(null);
const title = ref("");
const content = ref("");

// funcao de busca de noticias baseada no usuario
onMounted(async () => {
  user.value = await getCurrentUser();

  await handlefetchNews();
});

// funcao de login
async function handleLogin() {
  error.value = null;
  try {
    user.value = await login({ email: email.value, password: password.value });
    await handlefetchNews();
  } catch (err) {
    error.value = err.message;
  }
}

// funcao de logout
async function handleLogout() {
  await logout();
  user.value = null;
}

// funcao de criar noticias
async function handlecreateNews() {
  await createNews({ title: title.value, content: content.value });
  await handlefetchNews();

  title.value = "";
  content.value = "";

  alert("Feito");
}

// funcao de exibir noticias
async function handlefetchNews() {
  try {
    news.value = await fetchHomeNews(3); // ← salva no ref
  } catch (err) {
    error.value = err.message;
  }
}

// funcao para editar noticias
async function handleUpdateNews(newsItem) {
  try {
    const updatedNews = {
      title: newsItem.title,
      content: newsItem.content,
    };

    await updateNews(newsItem.id, updatedNews);

    const index = news.value.findIndex((n) => n.id === newsItem.id);
    if (index !== -1) {
      news.value[index] = { ...newsItem };
    }

    alert("Tarefa atualizada com sucesso");
    newsToEdit.value = null;
  } catch (error) {
    console.error("Erro ao atualizar tarefa:", error.message);
  }
}

// funcao para exclusao de noticias
async function handleDeleteNews(newsItem) {
  try {
    await deleteNews(newsItem.id);
    await handlefetchNews();
    console.log("Notícia excluída com sucesso");
  } catch (error) {
    console.error("Erro ao excluir notícia:", error.message);
  }
}

function openEdit(item) {
  newsToEdit.value = { ...item };
}
</script>

<template>
  <div class="d-lg-flex d-block text-light flex-wrap">
    <Navbar />
    <!-- tela de login -->
    <div class="login col-lg-5">
      <h2 class="text-end">Últimas notícias</h2>
      <!-- lista de exibicao de noticias que ocorre para todos mas permite exclusao e edicao apenas para usuarios com login e senha -->
      <ul v-if="news.length">
        <li class="list-unstyled p-1" v-for="item in news" :key="item.id">
          <div v-if="!newsToEdit || newsToEdit.id !== item.id">
            <div class="card p-xl-2 p-0">
              <div class="bg-light rounded card-body d-lg-flex d-block align-items-center">
                <div
                  class="rounded-circle bg-dark col-12"
                  style="width: 4rem; height: 4rem; margin: auto"
                ></div>
                <div class="bg-light m-2 bg-light text-start col-lg-9 col-12">
                  <div class="d-flex flex-row bg-light align-items-center">
                    <p class="mx-lg-2 mx-0 bg-light col-8">
                      <b class="bg-light">{{ item.title }},</b>
                    </p>
                    <p class="bg-light mx-lg-0 mx-2 col-3">
                      por: {{ item.author }}
                    </p>
                  </div>
                  <p class="mx-lg-2 mx-0 bg-light col-12">{{ item.content }}</p>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
      <div class="d-flex justify-content-center col-12">
        <RouterLink to="/news">
          <button class="btn btn-primary col-12" type="button">Visualizar todas</button>
        </RouterLink>
      </div>
      <hr class="d-lg-none d-sm-block" />
    </div>

    <div class="login col-lg-4 col-12" style="margin: auto">
      <WeatherPainel />
    </div>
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

.btn-primary {
  border-color: white;
}
.btn-primary:hover {
  background-color: white;
  color: #000;
}
</style>
