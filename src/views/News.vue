<script setup>
// imports
import { ref, onMounted } from "vue";
import Navbar from "../components/Navbar.vue";
import {
  getCurrentUser,
  createNews,
  fetchNews,
  updateNews,
  deleteNews,
} from "../services/news.js";

// variaveis
const user = ref(null);
const news = ref([]);
const newsToEdit = ref(null);
const title = ref("");
const content = ref("");

// funcao de busca de noticias baseada no usuario
onMounted(async () => {
  user.value = await getCurrentUser();

  await handlefetchNews();
});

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
    news.value = await fetchNews(); // ← salva no ref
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
  <div class="d-lg-flex d-block text-light">
    <Navbar />
    <!-- tela de login -->
    <div class="login col-lg-8">
      <h2 class="text-end">Notícias</h2>
      <!-- lista de exibicao de noticias que ocorre para todos mas permite exclusao e edicao apenas para usuarios com login e senha -->
      <ul v-if="news.length">
        <li class="list-unstyled p-1" v-for="item in news" :key="item.id">
          <div v-if="!newsToEdit || newsToEdit.id !== item.id">
            <div class="card p-xl-2 p-0">
              <div class="bg-light rounded card-body d-flex align-items-center">
                <div
                  class="rounded-circle bg-dark"
                  style="width: 4rem; height: 4rem"
                ></div>
                <div class="bg-light m-2 bg-light text-start col-lg-9 col-8">
                  <h3 class="mx-2 bg-light">
                    <b class="bg-light">{{ item.title }}</b>
                  </h3>
                  <p class="mx-2 bg-light col-12">Escrito por: {{item.author}}</p>
                  <p class="mx-2 bg-light col-12">{{ item.content }}</p>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=League+Spartan:wght@100..900&display=swap");

* {
  font-family: "League Spartan", sans-serif;
  background-color: #373737;
}

p{
  font-size: 1.1rem;
}

.login {
  padding: 2rem;
  min-height: 100vh;
  margin: auto;
}
</style>
