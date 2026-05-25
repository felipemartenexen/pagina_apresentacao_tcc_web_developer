/**
 * ============================================================
 *  TCC — Geração Automatizada de Relatórios e Análises
 *        Geoespaciais a partir de Linguagem Natural
 *  Arquivo: main.ts
 *  Descrição:
 *    Concentra todas as funcionalidades programadas em TypeScript
 *    para a landing page do projeto. O código é organizado em
 *    funções tipadas, com interfaces e enums, demonstrando os
 *    conceitos vistos em sala.
 * ============================================================
 */

// ---------- TIPOS, INTERFACES E ENUMS ----------

/** Categorias possíveis para filtrar os cards de funcionalidades. */
type CategoriaCard =
    | "todos"
    | "ia"
    | "geo"
    | "frontend"
    | "backend"
    | "dados";

/** Estrutura usada para a estimativa de esforço retornada ao usuário. */
interface EstimativaEsforco {
    horasTotais: number;
    diasUteis: number;
    semanasUteis: number;
    dataConclusao: Date;
}

/** Temas suportados pela página. */
enum Tema {
    Claro = "light",
    Escuro = "dark"
}


// ---------- UTILIDADES ----------

/**
 * Função utilitária para selecionar elementos do DOM com tipagem segura.
 * Lança erro caso o elemento não exista, evitando "null" silencioso.
 */
function $<T extends HTMLElement>(seletor: string): T {
    const el = document.querySelector<T>(seletor);
    if (!el) {
        throw new Error(`Elemento não encontrado: ${seletor}`);
    }
    return el;
}

/**
 * Formata uma data no padrão brasileiro extenso.
 * Ex.: "Hoje é segunda-feira, 25 de maio de 2026"
 */
function formatarDataExtensa(data: Date): string {
    const opcoes: Intl.DateTimeFormatOptions = {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };
    return data.toLocaleDateString("pt-BR", opcoes);
}


// ---------- FUNCIONALIDADE 1: DATA ATUAL ----------

/** Exibe a data atual formatada em PT-BR no hero. */
function exibirDataAtual(): void {
    const hoje = new Date();
    const elemento = $<HTMLElement>("#dataAtual");
    // capitaliza primeira letra
    const texto = formatarDataExtensa(hoje);
    elemento.textContent = texto.charAt(0).toUpperCase() + texto.slice(1);
}


// ---------- FUNCIONALIDADE 2: CONTADOR DE DIAS PARA O TCC ----------

/**
 * Calcula a diferença em dias entre hoje e uma data alvo.
 * Retorna número negativo caso a data já tenha passado.
 */
function calcularDiasRestantes(dataAlvo: Date): number {
    const hoje = new Date();
    // Zera horas para comparar apenas dias
    hoje.setHours(0, 0, 0, 0);
    dataAlvo.setHours(0, 0, 0, 0);
    const msPorDia = 1000 * 60 * 60 * 24;
    return Math.round((dataAlvo.getTime() - hoje.getTime()) / msPorDia);
}

/** Atualiza o elemento HTML com o contador de dias até a entrega. */
function exibirContagemRegressiva(dataEntrega: Date): void {
    const dias = calcularDiasRestantes(new Date(dataEntrega.getTime()));
    const elemento = $<HTMLElement>("#contadorDias");

    if (dias > 1) {
        elemento.textContent = `${dias} dias`;
    } else if (dias === 1) {
        elemento.textContent = "Falta 1 dia! 🎯";
    } else if (dias === 0) {
        elemento.textContent = "Hoje é o dia da entrega! 🚀";
    } else {
        elemento.textContent = `TCC entregue há ${Math.abs(dias)} dias ✅`;
    }
}


// ---------- FUNCIONALIDADE 3: ALTERNAR TEMA CLARO/ESCURO ----------

/** Aplica o tema na tag <html> e atualiza o ícone do botão. */
function aplicarTema(tema: Tema): void {
    document.documentElement.setAttribute("data-bs-theme", tema);
    localStorage.setItem("tcc-tema", tema);

    const icone = $<HTMLElement>("#themeIcon");
    const label = $<HTMLElement>("#themeLabel");

    if (tema === Tema.Escuro) {
        icone.className = "bi bi-sun-fill";
        label.textContent = "Claro";
    } else {
        icone.className = "bi bi-moon-stars-fill";
        label.textContent = "Escuro";
    }
}

/** Inicializa o tema lendo a preferência salva (ou usando claro como padrão). */
function inicializarTema(): void {
    const salvo = localStorage.getItem("tcc-tema") as Tema | null;
    const temaInicial: Tema = salvo ?? Tema.Claro;
    aplicarTema(temaInicial);

    const botao = $<HTMLButtonElement>("#themeToggle");
    botao.addEventListener("click", () => {
        const atual = document.documentElement.getAttribute("data-bs-theme");
        aplicarTema(atual === Tema.Escuro ? Tema.Claro : Tema.Escuro);
    });
}


// ---------- FUNCIONALIDADE 4: FILTRO DE CARDS ----------

/**
 * Filtra os cards exibindo apenas os que pertencem à categoria escolhida.
 * Quando categoria === "todos", exibe todos.
 */
function filtrarCards(categoria: CategoriaCard): void {
    const cards = document.querySelectorAll<HTMLElement>(".card-item");
    let visiveis = 0;

    cards.forEach((card) => {
        const cat = card.dataset.categoria as CategoriaCard | undefined;
        const mostrar = categoria === "todos" || cat === categoria;

        card.classList.toggle("d-none", !mostrar);
        if (mostrar) visiveis++;
    });

    // Mostra mensagem caso nenhum card seja visível
    const semResultados = $<HTMLElement>("#semResultados");
    semResultados.classList.toggle("d-none", visiveis > 0);
}

/** Conecta os botões de filtro à função de filtrar. */
function inicializarFiltros(): void {
    const botoes = document.querySelectorAll<HTMLButtonElement>(".filtro-btn");

    botoes.forEach((btn) => {
        btn.addEventListener("click", () => {
            // Atualiza o estado visual dos botões
            botoes.forEach((b) => {
                b.classList.remove("btn-primary");
                b.classList.add("btn-outline-primary");
            });
            btn.classList.remove("btn-outline-primary");
            btn.classList.add("btn-primary");

            // Aplica o filtro
            const categoria = (btn.dataset.filtro as CategoriaCard) ?? "todos";
            filtrarCards(categoria);
        });
    });
}


// ---------- FUNCIONALIDADE 5: CALCULADORA DE ESFORÇO ----------

/**
 * Recebe parâmetros numéricos e devolve uma estimativa estruturada.
 * Demonstra tipagem de entrada/saída e validação básica.
 */
function calcularEsforco(
    numTarefas: number,
    tempoMedioHoras: number,
    horasPorDia: number
): EstimativaEsforco {
    if (numTarefas < 0 || tempoMedioHoras < 0 || horasPorDia <= 0) {
        throw new Error("Valores inválidos para o cálculo.");
    }

    const horasTotais = numTarefas * tempoMedioHoras;
    const diasUteis = Math.ceil(horasTotais / horasPorDia);
    const semanasUteis = +(diasUteis / 5).toFixed(1);

    // Calcula a data prevista, pulando finais de semana
    const dataConclusao = new Date();
    let diasAdicionados = 0;
    while (diasAdicionados < diasUteis) {
        dataConclusao.setDate(dataConclusao.getDate() + 1);
        const diaSemana = dataConclusao.getDay(); // 0 = domingo, 6 = sábado
        if (diaSemana !== 0 && diaSemana !== 6) {
            diasAdicionados++;
        }
    }

    return { horasTotais, diasUteis, semanasUteis, dataConclusao };
}

/** Lê os valores do formulário, calcula e exibe o resultado. */
function inicializarCalculadora(): void {
    const btn = $<HTMLButtonElement>("#calcularBtn");
    const resultado = $<HTMLElement>("#resultadoCalculo");

    btn.addEventListener("click", () => {
        const numTarefas = parseFloat(($<HTMLInputElement>("#numTarefas")).value);
        const tempoMedio = parseFloat(($<HTMLInputElement>("#tempoMedio")).value);
        const horasDia = parseFloat(($<HTMLInputElement>("#horasDia")).value);

        if (isNaN(numTarefas) || isNaN(tempoMedio) || isNaN(horasDia)) {
            resultado.className = "alert alert-warning mb-0";
            resultado.innerHTML = '<i class="bi bi-exclamation-triangle me-1"></i> Preencha todos os campos com números válidos.';
            return;
        }

        try {
            const e = calcularEsforco(numTarefas, tempoMedio, horasDia);
            const dataFmt = e.dataConclusao.toLocaleDateString("pt-BR", {
                day: "2-digit", month: "long", year: "numeric"
            });

            resultado.className = "alert alert-success mb-0";
            resultado.innerHTML = `
                <h6 class="alert-heading mb-3">
                    <i class="bi bi-check-circle-fill me-1"></i> Estimativa calculada
                </h6>
                <div class="row text-center g-2">
                    <div class="col-md-3">
                        <div class="small text-muted">Horas totais</div>
                        <strong class="fs-5">${e.horasTotais}h</strong>
                    </div>
                    <div class="col-md-3">
                        <div class="small text-muted">Dias úteis</div>
                        <strong class="fs-5">${e.diasUteis}</strong>
                    </div>
                    <div class="col-md-3">
                        <div class="small text-muted">Semanas</div>
                        <strong class="fs-5">${e.semanasUteis}</strong>
                    </div>
                    <div class="col-md-3">
                        <div class="small text-muted">Conclusão prevista</div>
                        <strong class="fs-6">${dataFmt}</strong>
                    </div>
                </div>
            `;
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Erro desconhecido.";
            resultado.className = "alert alert-danger mb-0";
            resultado.innerHTML = `<i class="bi bi-x-circle me-1"></i> ${msg}`;
        }
    });
}


// ---------- FUNCIONALIDADE 6: ANO ATUAL NO FOOTER ----------

function atualizarAnoFooter(): void {
    const ano = new Date().getFullYear();
    $<HTMLElement>("#anoAtual").textContent = ano.toString();
}


// ---------- BOOTSTRAP DA APLICAÇÃO ----------

/**
 * Função principal — orquestra a inicialização de todas as
 * funcionalidades depois que o DOM estiver pronto.
 */
function iniciarApp(): void {
    // 🗓️ Defina aqui a data alvo da entrega do TCC
    const DATA_ENTREGA_TCC = new Date("2026-11-30T23:59:00");

    exibirDataAtual();
    exibirContagemRegressiva(DATA_ENTREGA_TCC);
    inicializarTema();
    inicializarFiltros();
    inicializarCalculadora();
    atualizarAnoFooter();

    console.log("✅ GeoNL — aplicação inicializada com sucesso.");
}

// Inicia tudo quando o documento estiver pronto
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarApp);
} else {
    iniciarApp();
}
