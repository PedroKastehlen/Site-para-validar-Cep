document.getElementById('btnConsultar').addEventListener('click', function() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');

    if (cep.length !== 8) {
        alert("Digite um CEP válido.");
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(dados => {
            if (dados.erro) {
                alert("CEP não encontrado.");
            } else {
                // Preenche os campos e mostra a div
                document.getElementById('rua').innerText = dados.logradouro;
                document.getElementById('bairro').innerText = dados.bairro;
                document.getElementById('cidade').innerText = `${dados.localidade} - ${dados.uf}`;
                document.getElementById('ddd').innerText = `${dados.ddd}`;
                
                document.getElementById('resultado').classList.remove('hidden');
            }
        })
        .catch(() => alert("Erro ao conectar no servidor."));
});