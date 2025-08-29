import { supabase } from "../supabase";

// obter atual usuario
export async function getCurrentUser() {
    const { data } = await supabase.auth.getUser();
    return data.user;
}

// carregar noticias
export async function fetchNews() {
    const { data, error } = await supabase.from('news').select('*');
    if (error) throw error;
    return data;
};

export async function fetchHomeNews(limit = null) {
    let query = supabase.from("news").select("*").order("created_at", { ascending: false });

    if (limit) query = query.limit(limit);

    const { data, error } = await query;
    if (error) throw error;
    return data;
}


// login
export async function login({ email, password }) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) throw error;
    return data.user;
}

// logout
export async function logout() {
    await supabase.auth.signOut();
}

// enviar noticias
export async function createNews({ title, content, author }) {
    const user = await supabase.auth.getUser();

    const { data, error } = await supabase.from("news").insert({
        title: title,
        content: content,
        author: author,
        user_id: user.data.user.id,
    })

    if (error) throw error;
    return data;
}

export async function fetchNewsToEdit() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return []; // se não estiver logado, retorna vazio

    const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('author', user.user_metadata.display_name);

    if (error) throw error;
    return data;
};


// atualizar noticias
export async function updateNews(id, updatedNews) {
    const { data, error } = await supabase
        .from("news")
        .update(updatedNews)
        .eq("id", id);

    if (error) throw error;
    return data;
}

// excluir noticias
export async function deleteNews(id) {
    const { data, error } = await supabase
        .from("news")
        .delete()
        .eq('id', id);

    if (error) throw error;
    return data;
}