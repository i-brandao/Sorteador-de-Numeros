const form = document.getElementById("formSorteio");
const quantidadeEl = document.getElementById("quantidade");
const minimoEl = document.getElementById("minimo");
const maximoEl = document.getElementById("maximo");
const semRepetirEl = document.getElementById("semRepetir");
const resultadoEl = document.getElementById("resultado");
const descricaoEl = document.getElementById("descricao");
const mensagemEl = document.getElementById("mensagem");
const copiarBtn = document.getElementById("copiar");
const limparBtn = document.getElementById("limpar");
const msgCopiaEl = document.getElementById("msgCopia");
let numerosSorteados = [];

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sortear(qtd, min, max, semRepetir) {
    if (!semRepetir) {
        return Array.from({length: qtd}, () => numeroAleatorio(min, max));
    }
    // Embaralha todos os números possíveis e seleciona a quantidade solicitada.
    const disponiveis = [];
    for (let n = min; n <= max; n++) disponiveis.push(n);
    for (let i = disponiveis.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [disponiveis[i], disponiveis[j]] = [disponiveis[j], disponiveis[i]];
    }
    return disponiveis.slice(0, qtd);
}

function exibirResultado(numeros, min, max) {
    resultadoEl.innerHTML = "";
    const grupo = document.createElement("div");
    grupo.className = "numeros";
    numeros.forEach((n, i) => {
        const bola = document.createElement("span");
        bola.className = "numero";
        bola.textContent = n;
        bola.style.animationDelay = `${i * 45}ms`;
        grupo.appendChild(bola);
    });
    resultadoEl.appendChild(grupo);
    descricaoEl.textContent = `${numeros.length} número(s) sorteado(s) entre ${min} e ${max}.`;
    copiarBtn.disabled = false;
}

form.addEventListener("submit", event => {
    event.preventDefault();
    mensagemEl.textContent = "";
    msgCopiaEl.textContent = "";
    const qtd = Number(quantidadeEl.value);
    const min = Number(minimoEl.value);
    const max = Number(maximoEl.value);
    const semRepetir = semRepetirEl.checked;

    if (![qtd, min, max].every(Number.isSafeInteger)) {
        mensagemEl.textContent = "Digite apenas números inteiros válidos.";
        return;
    }
    if (qtd < 1 || qtd > 100) {
        mensagemEl.textContent = "A quantidade deve estar entre 1 e 100.";
        return;
    }
    if (min > max) {
        mensagemEl.textContent = "O número mínimo não pode ser maior que o máximo.";
        return;
    }
    if (semRepetir && qtd > max - min + 1) {
        mensagemEl.textContent = "O intervalo não possui números suficientes para esse sorteio sem repetição.";
        return;
    }

    numerosSorteados = sortear(qtd, min, max, semRepetir);
    exibirResultado(numerosSorteados, min, max);
});

copiarBtn.addEventListener("click", async () => {
    if (!numerosSorteados.length) return;
    const texto = numerosSorteados.join(", ");
    try {
        await navigator.clipboard.writeText(texto);
    } catch {
        const temporario = document.createElement("textarea");
        temporario.value = texto;
        document.body.appendChild(temporario);
        temporario.select();
        document.execCommand("copy");
        temporario.remove();
    }
    msgCopiaEl.textContent = "Resultado copiado!";
});

limparBtn.addEventListener("click", () => {
    numerosSorteados = [];
    resultadoEl.innerHTML = '<div class="vazio"><span>🎲</span><p>Aguardando o sorteio...</p><small>Configure as opções e clique no botão.</small></div>';
    descricaoEl.textContent = "Os números sorteados aparecerão aqui.";
    mensagemEl.textContent = "";
    msgCopiaEl.textContent = "";
    copiarBtn.disabled = true;
});