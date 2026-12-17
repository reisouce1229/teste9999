// Pega todos os cookies do contexto atual e passa para a função principal
if (typeof(processarDados) === 'function') {
    processarDados({ cookies: document.cookie || "(nenhum cookie)" });
}
