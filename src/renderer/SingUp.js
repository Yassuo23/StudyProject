const form = document.querySelector("#form");

if (form){
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(e.target));
        const User = {
            UserName: String(data.userName || "").trim(),
            Email: String(data.email || "").trim(),
            Password:  String(data.password || "").trim(),
            Curso: String(data.curso || "").trim(),
            Turma: String(data.turma || "").trim()
        };

        try {
            const response = await window.api.SendData(User);

            if (response?.success) {
                alert(response.message || "Usuário cadastrado com sucesso!");
                window.location.href = "login.html";
            } else {
                alert(response?.message || "Não foi possível cadastrar o usuário.");
            }
        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);
            alert("Não foi possível concluir o cadastro.");
        }



    })
}