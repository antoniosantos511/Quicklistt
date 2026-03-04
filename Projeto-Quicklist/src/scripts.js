document.addEventListener('DOMContentLoaded', function () {

    // = // ELEMENTOS
    const lista = document.querySelector('.lista');
    const botaoVerMais = document.querySelector('.ver-mais');
    const botaoTopo = document.querySelector('.botao-topo');
    const input = document.getElementById('busca'); // corrigido
    const botaoAdd = document.getElementById('buscar'); // corrigido
    const botaoFechar = document.querySelector('.fechar-lista');

    // = // DADOS PADRÃO
    const alimentos = [
        { nome: 'Leite', img: 'imagem/leite.jpg' },
        { nome: 'Arroz', img: 'imagem/arroz.jpg' },
        { nome: 'Feijão', img: 'imagem/feijão.jpg' },
        { nome: 'Açúcar', img: 'imagem/açucar.jpg' },
        { nome: 'Pão', img: 'imagem/pao-de-forma-caseiro_02.jpg' },
        { nome: 'Biscoito', img: 'imagem/bolacha.jpeg' },
        { nome: 'Café', img: 'imagem/cafe.jpeg' },
        { nome: 'Óleo', img: 'imagem/oleo.jpg' },
        { nome: 'Macarrão', img: 'imagem/macarrao.jpg' }
    ];

    let verMaisUsado = false;

    // = // FUNÇÃO PARA CRIAR ITEM COM FOTO LADO A LADO
    function criarItem(nome, img = 'imagem/padrao.jpeg') {
        if (!lista) return;

        const li = document.createElement('li');
        li.className = 'item-card'; // nova classe para styling
        li.innerHTML = `
            <div class="card-container">
                <img src="${img}" class="produto-img">
                <div class="card-info">
                    <span class="nome">${nome}</span>
                    <div class="controles">
                        <button class="menos">−</button>
                        <span class="quantidade">0</span>
                        <button class="Adicionar">✚</button>
                        <button class="delete">🗑️</button>
                    </div>
                </div>
            </div>
        `;
        lista.appendChild(li);
    }

    // = // BUSCAR COMIDAS NA API
    async function buscarComidasAPI(nome) {
        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${nome}`);
            const data = await res.json();
            return data.meals || [];
        } catch (error) {
            console.error('Erro ao buscar comidas da API:', error);
            return [];
        }
    }

    // = // VER MAIS
    if (botaoVerMais) {
        botaoVerMais.addEventListener('click', () => {
            if (verMaisUsado) return;

            alimentos.forEach(item => criarItem(item.nome, item.img));

            verMaisUsado = true;
            botaoVerMais.style.display = '';

            if (botaoTopo) botaoTopo.style.display = 'block';

            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            });
        });
    }

    // = // BOTÃO TOPO
    if (botaoTopo) {
        botaoTopo.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // = // ADICIONAR PELO INPUT (USANDO API)
    if (botaoAdd) {
        botaoAdd.addEventListener('click', async () => {
            if (!input) return;

            const valor = input.value.trim();
            if (!valor) return;

            // Buscar na API
            const comidas = await buscarComidasAPI(valor);
            if (comidas.length > 0) {
                comidas.forEach(item => criarItem(item.strMeal, item.strMealThumb));
            } else {
                criarItem(valor); // se não achar na API, cria item simples
            }

            input.value = '';
        });

        // Buscar ao apertar Enter
        input.addEventListener('keypress', async (e) => {
            if (e.key === 'Enter') {
                botaoAdd.click();
            }
        });
    }

    // = // CONTROLE + − 🗑️
    if (lista) {
        lista.addEventListener('click', (e) => {
            const li = e.target.closest('li');
            if (!li) return;

            const qtdEl = li.querySelector('.quantidade');
            let qtd = Number(qtdEl.textContent);

            // +
            if (e.target.classList.contains('Adicionar')) {
                qtdEl.textContent = qtd + 1;
            }

            // −
            if (e.target.classList.contains('menos')) {
                if (qtd > 0) qtdEl.textContent = qtd - 1;
            }

            // 🗑️
            if (e.target.classList.contains('delete')) {
                li.remove();
            }
        });
    }

    // = // FECHAR / SALVAR LISTA
    if (botaoFechar) {
        botaoFechar.addEventListener('click', () => {
            if (!lista) return;

            const itensSalvos = [];

            document.querySelectorAll('.lista li').forEach(li => {
                const nome = li.querySelector('.nome').textContent;
                const quantidade = Number(li.querySelector('.quantidade').textContent);

                if (quantidade > 0) {
                    itensSalvos.push({ nome, quantidade });
                }
            });

            if (itensSalvos.length === 0) {
                alert('Nenhum item adicionado 😅');
                return;
            }

            const agora = new Date();

            const registro = {
                data: agora.toLocaleDateString('pt-BR'),
                hora: agora.toLocaleTimeString('pt-BR'),
                itens: itensSalvos
            };

            const historico = JSON.parse(localStorage.getItem('listas')) || [];
            historico.push(registro);

            localStorage.setItem('listas', JSON.stringify(historico));

            alert('Lista salva com sucesso ✅');

            lista.innerHTML = '';
            verMaisUsado = false;

            if (botaoVerMais) botaoVerMais.style.display = 'block';
        });
    }

});
