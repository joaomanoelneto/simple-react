const state = {
    nome: "João",
    carregando: true
}

const executar = (codigo) => {
    try {
        return eval(codigo) ?? "..."
    } catch (error) {
        console.error(error);
        return "..."
    }
}

const renderizar = () => {
    document.querySelectorAll("[componente]").forEach(elemento => {
        if (!elemento.template) {
            elemento.template = elemento.innerHTML;
        }

        elemento.innerHTML = elemento.template.replace(
            /\{\{([\s\S]*?)\}\}/g,
            (innerText, codigo) => executar(codigo.trim())
        );
    });
}

const atualizar = (codigo) => {
    try {
        eval(codigo);
        renderizar();
    } catch (error) {
        console.error(error);
    }
}

atualizar()