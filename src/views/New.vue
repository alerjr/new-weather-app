<script setup>
// imports
import { ref, onMounted } from "vue";
import Navbar from "../components/Navbar.vue";
import {
  login,
  logout,
  getCurrentUser,
  createNews,
  fetchNewsToEdit,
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
const author = ref("");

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
  await createNews({
    title: title.value,
    content: content.value,
    author: user.value.user_metadata.display_name,
  });
  await handlefetchNews();

  title.value = "";
  content.value = "";

  alert("Feito");
}

// funcao de exibir noticias
async function handlefetchNews() {
  try {
    news.value = await fetchNewsToEdit(); // ← salva no ref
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
    <div class="login col-lg-4 min-vh-100" v-if="user">
      <div class="d-flex justify-content-around">
        <p>
          Bem-vindo,<br />
          {{ user.user_metadata.display_name }}
        </p>
        <button class="btn btn-primary btn-logout mx-2 col-2" @click="handleLogout">
          Sair
        </button>
      </div>
      <hr v-if="news.length" />
      <h2 class="text-end mt-4" v-if="news.length">Suas notícias</h2>
      <!-- lista de exibicao de noticias que ocorre para todos mas permite exclusao e edicao apenas para usuarios com login e senha -->
      <ul v-if="news.length">
        <li class="list-unstyled p-1" v-for="item in news" :key="item.id">
          <div v-if="!newsToEdit || newsToEdit.id !== item.id">
            <div class="card p-xl-2 p-0">
              <div class="bg-light rounded card-body d-flex flex-wrap justify-content-center align-items-center">
                <div class="bg-light col-xl-3 col-12 d-flex justify-content-center">
                <div
                  class="rounded-circle bg-dark mx-2 col-12"
                  style="width: 3rem; height: 3rem"
                ></div>
                </div>
                <div class="bg-light text-xl-end text-center mt-2 col-9">
                  <p class="bg-light">
                    <b class="bg-light">{{ item.title }}</b>
                  </p>
                  <p class="bg-light col-12">{{ item.content }}</p>
                </div>
              </div>
            </div>
          </div>
          <div v-if="user" class="mt-2">
            <button class="btn btn-primary" v-if="!newsToEdit" @click="openEdit(item)">
              Editar
            </button>
            <button
              class="btn mx-2 btn-primary"
              v-if="!newsToEdit"
              @click="handleDeleteNews(item)"
            >
              Excluir
            </button>

            <div v-if="newsToEdit && newsToEdit.id === item.id">
              <div class="card p-xl-2">
                <div
                  class="bg-light rounded card-body d-flex align-items-center justify-content-around"
                >
                  <div
                    class="rounded-circle bg-dark col-2"
                    style="width: 4rem; height: 4rem"
                  ></div>
                  <div class="bg-light m-2 bg-light text-start mt-4">
                    <b class="bg-light"
                      ><input v-model="newsToEdit.title" class="form-control col-12"
                    /></b>
                    <br />
                    <textarea
                      rows="10"
                      v-model="newsToEdit.content"
                      class="form-control col-12"
                    />
                    <br />
                    <button
                      @click="handleUpdateNews(newsToEdit)"
                      class="btn btn-primary col-xl-5 col-12 mb-lg-0 mb-2 p-1 m-1"
                    >
                      Salvar
                    </button>
                    <button
                      @click="newsToEdit = null"
                      class="btn btn-primary col-xl-5 col-12 mb-lg-0 mb-2 p-1 m-1"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>

      <div
        class="d-lg-flex d-none mt-4 justify-content-center align-items-center vh-100"
        style="margin: auto"
        v-if="!news.length"
      >
        <h3 class="col-6 text-center">Você ainda não possui nenhuma publicação</h3>
        <img class="col-md-6 col-12" src="../assets/no-news.svg" alt="" />
      </div>

      <div
        class="d-flex d-lg-none flex-wrap justify-content-center"
        style="margin-top: 4rem"
        v-if="!news.length"
      >
        <h3 class="text-center mt-4">Você ainda não possui nenhuma publicação</h3>
        <img class="col-md-6 col-12" src="../assets/no-news.svg" alt="" />
      </div>
    </div>

    <div
      class="login vh-100 d-flex justify-content-center align-items-center"
      style="margin: auto"
      v-if="!user"
    >
      <h2 class="text-start col-lg-3 col-6 mx-2">
        Acesse suas notícias e faça seu gerenciamento
      </h2>
      <form
        @submit.prevent="handleLogin"
        class="p-2 d-flex mx-2 mt-4 flex-wrap justify-content-center"
      >
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="form-control mt-3 col-12 rounded-pill p-2"
          required
        />
        <br />
        <input
          v-model="password"
          type="password"
          placeholder="Senha"
          class="form-control mt-3 col-12 rounded-pill p-2"
          required
        />
        <br />
        <button type="submit" class="btn btn-primary mt-4 col-6 rounded">Entrar</button>
      </form>

      <!-- aviso de erro de login -->
      <div v-if="error" class="error text-center">{{ error }}</div>
    </div>

    <div class="login col-lg-4 col-12" v-if="user">
      <!-- tela para usuario logado -->
      <div>
        <h2 class="text-center mt-4">Crie uma postagem</h2>
        <!-- aba de envio de noticias -->
        <form @submit.prevent="handlecreateNews">
          <label class="form-label mt-4">Título</label>
          <input type="text" class="form-control" required v-model="title" />

          <label class="form-label mt-3">Conteúdo</label>
          <textarea
            type="text"
            rows="15"
            class="form-control"
            required
            v-model="content"
          />

          <button class="btn btn-primary mt-3" type="submit">Criar</button>
        </form>
      </div>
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
  height: 2.5rem;
}
.btn-primary:hover {
  background-color: white;
  color: #000;
}

input,
input::placeholder,
textarea {
  color: white;
}

textarea {
  resize: none;
}
</style>
