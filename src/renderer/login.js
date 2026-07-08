const form = document.querySelector("#login");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(e.target));
        const payload = {
            email: String(data.email || "").trim(),
            password: String(data.password || "").trim()
        };

        try {
            const success = await window.api.login(payload);

            if (success) {
                console.log("Login aprovado");
            } else {
                alert("E-mail ou senha incorretos.");
            }
        } catch (error) {
            console.error("Erro ao validar login:", error);
            alert("Não foi possível validar o login.");
        }
    });
}