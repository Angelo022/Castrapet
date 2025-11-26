document.addEventListener("DOMContentLoaded", () => {

    const btn = document.getElementById("btnSalvar");
    const errosBox = document.getElementById("erros");

    btn.addEventListener("click", function (e) {
        e.preventDefault(); // impede envio até validar

        let erros = [];

        // Pega valores
        const especie = document.getElementById("especie").value.trim();
        const observacoes = document.getElementById("observacoes").value.trim();
        const raca = document.getElementById("raca").value.trim();
        const idade = document.getElementById("idade").value.trim();
        const data = document.getElementById("data").value.trim();
        const sexo = document.getElementById("sexo").value.trim();
        const peso = document.getElementById("peso").value.trim();
        const vacinacao = document.getElementById("vacinacao").value.trim();

        // ===== VALIDAÇÕES =====

        if (especie === "" || especie === "Selecione")
            erros.push("Selecione a espécie.");

        if (observacoes.length === 0)
            erros.push("Informe as observações.");

        if (raca.length === 0)
            erros.push("Informe a raça/porte.");

        if (idade === "" || isNaN(idade) || idade <= 0)
            erros.push("Informe uma idade válida.");

        if (data === "")
            erros.push("Selecione a data de agendamento.");

        if (sexo.length === 0)
            erros.push("Informe o sexo.");

        if (peso === "" || isNaN(peso))
            erros.push("Informe um peso válido.");

        if (vacinacao === "" || vacinacao === "Selecione")
            erros.push("Informe se a vacinação está em dia.");

        // ===== EXIBE ERROS =====

        if (erros.length > 0) {
            errosBox.innerHTML = erros.map(e => `• ${e}`).join("<br>");
            return; // não salva se houver erro
        }

        errosBox.innerHTML = ""; // limpa erros

        alert("Formulário válido! 🔥");
        // aqui você pode enviar via fetch/axios ou liberar submit
    });

});
