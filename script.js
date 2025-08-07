// ======================================================
// SEU CÓDIGO ORIGINAL TRADUZIDO PARA JAVASCRIPT
// ======================================================

function eh_bissexto(ano) {
    return (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
}

function calcular_dias_totais(dia, mes, ano) {
    let cont = 0;
    const meses = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    for (let i = 1; i < ano; i++) {
        if (eh_bissexto(i)) {
            cont += 366;
        } else {
            cont += 365;
        }
    }

    for (let m = 0; m < mes - 1; m++) {
        if (m === 1 && eh_bissexto(ano)) { // m === 1 é Fevereiro
            cont += 29;
        } else {
            cont += meses[m];
        }
    }

    cont += dia;
    return cont;
}

// ======================================================
// LÓGICA DE INTERAÇÃO COM A PÁGINA HTML
// ======================================================

// 1. Pegar referências aos elementos do HTML
const inputData1 = document.getElementById('data1');
const inputData2 = document.getElementById('data2');
const botaoCalcular = document.getElementById('botao-calcular');
const elementoResultado = document.getElementById('resultado');
const elementoErro = document.getElementById('mensagem-erro');

// Esta função será chamada toda vez que o usuário digitar nos campos de data.
function formatarData(event) {
    // Pega o campo de input onde o evento aconteceu
    const input = event.target;
    
    // 1. Remove tudo que não for número
    let valor = input.value.replace(/\D/g, '');

    // 2. Adiciona a primeira barra (DD/)
    if (valor.length > 2) {
        valor = valor.substring(0, 2) + '/' + valor.substring(2);
    }
    
    // 3. Adiciona a segunda barra (MM/)
    if (valor.length > 5) {
        valor = valor.substring(0, 5) + '/' + valor.substring(5, 9);
    }
    
    // 4. Atualiza o valor no campo de input
    input.value = valor;
}

// Adiciona o "ouvinte" do evento de input para os dois campos
inputData1.addEventListener('input', formatarData);
inputData2.addEventListener('input', formatarData);

// 2. Adicionar um "ouvinte de evento" ao botão
botaoCalcular.addEventListener('click', () => {
    // Limpa mensagens anteriores
    elementoResultado.textContent = '';
    elementoErro.textContent = '';

    // 3. Pega os valores dos campos de texto
    const data1String = inputData1.value;
    const data2String = inputData2.value;

    if (!data1String || !data2String) {
        elementoErro.textContent = 'Por favor, preencha as duas datas.';
        return;
    }

    // 4. Analisa e valida a string "DD/MM/AAAA"
    const partes1 = data1String.split('/');
    const partes2 = data2String.split('/');

    if (partes1.length !== 3 || partes2.length !== 3) {
        elementoErro.textContent = 'Formato inválido. Use DD/MM/AAAA.';
        return;
    }

    // Converte as partes para números
    const [dia1, mes1, ano1] = partes1.map(Number);
    const [dia2, mes2, ano2] = partes2.map(Number);

    // Validação básica se os números são válidos
    if (isNaN(dia1) || isNaN(mes1) || isNaN(ano1) || isNaN(dia2) || isNaN(mes2) || isNaN(ano2)) {
         elementoErro.textContent = 'Data inválida. Use apenas números e barras.';
         return;
    }
    
    // (Validação extra) Verifica se as datas fazem sentido
    if (mes1 > 12 || mes2 > 12 || dia1 > 31 || dia2 > 31 || mes1 < 1 || mes2 < 1 || dia1 < 1 || dia2 < 1) {
         elementoErro.textContent = 'Data inválida. Dia ou mês fora do intervalo permitido.';
         return;
    }

    // 5. Usa o SEU algoritmo para fazer o cálculo
    const total_dias1 = calcular_dias_totais(dia1, mes1, ano1);
    const total_dias2 = calcular_dias_totais(dia2, mes2, ano2);

    const diferenca_final = Math.abs(total_dias2 - total_dias1);

    // 6. Mostra o resultado na tela
    elementoResultado.textContent = `A diferença é de ${diferenca_final} Dia(s).`;
});