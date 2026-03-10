document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form-cadastro");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
      startup_nome: document.getElementById("startup-nome").value,
      startup_cnpj: document.getElementById("startup-cnpj").value,
      responsavel_nome: document.getElementById("responsavel-nome").value,
      responsavel_telefone: document.getElementById("responsavel-telefone").value,
      responsavel_email: document.getElementById("responsavel-email").value,
      startup_logo: document.getElementById("startup-logo").value,
      startup_video: document.getElementById("startup-video").value,
    };

    try {
      const resposta = await fetch(
        "https://script.google.com/macros/s/AKfycbzwfaRNKbwTvb5739CtRfwhFamhgOpxd3Pr77OzfQh70aNgnesNypY4vUEC-4yxOO6K/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        }
      );

      const resultado = await resposta.json();
      if (resultado.result === "success") {
        alert("Startup cadastrada com sucesso!");
        form.reset();
      } else {
        alert("Erro ao cadastrar. Tente novamente.");
      }
    } catch (erro) {
      console.error("Erro:", erro);
      alert("Erro ao enviar os dados. Verifique sua conexão.");
    }
  });
});
