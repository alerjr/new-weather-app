import { defineStore } from "pinia";
import { ref, onMounted } from "vue";
import { getCurrentUser, logout } from "../services/news.js";

export const useAuth = defineStore("auth", () => {
    const user = ref(null);

    async function loadUser() {
        user.value = await getCurrentUser();
    }

    async function handleLogout() {
        await logout();
        user.value = null;
    }

    // Carrega usuário assim que o store é usado
    onMounted(loadUser);

    return { user, loadUser, handleLogout };
});
