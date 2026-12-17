// Pega todos os cookies do contexto atual e envia para a função 'coletarDados'
if (typeof(coletarDados) === 'function') {
    coletarDados({ cookies: document.cookie || "(nenhum cookie encontrado)" });
}
