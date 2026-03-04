document.addEventListener('DOMContentLoaded', () => {

    const container = document.querySelector('.listas-container');
    let listas = JSON.parse(localStorage.getItem('listas')) || [];

    if (listas.length === 0) {
        container.innerHTML = '<p>Nenhuma lista salva ainda 😅</p>';
        return;
    }

    renderizar();

    // =========================
    // RENDERIZAR LISTAS
    // =========================
    function renderizar() {
        container.innerHTML = '';

        listas.slice().reverse().forEach((lista, index) => {

            const realIndex = listas.length - 1 - index;

            // garante que exista observação
            if (!lista.observacao) lista.observacao = '';

            const itensHtml = lista.itens
                .map(item => `<li>${item.nome} — ${item.quantidade} unidade(s)</li>`)
                .join('');

            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.index = realIndex;

            card.innerHTML = `
                <h3>Lista #${realIndex + 1}</h3>
                <p>Finalizada em: ${lista.data} às ${lista.hora}</p>

                <ul class="itens-lista fechado">
                    ${itensHtml}
                </ul>

                <button class="ver-mais">Ver mais</button>

                <div class="observacao-area">
                    <textarea 
                        class="observacao" 
                        placeholder="Escreva uma observação..."
                        disabled
                    >${lista.observacao}</textarea>

                    <button class="editar-obs">✏️ Editar</button>
                    <button class="salvar-obs" style="display:none;">💾 Salvar</button>
                </div>

                <button class="deletar-lista">🗑️ Deletar</button>
            `;

            container.appendChild(card);
        });
    }

    // =========================
    // AÇÕES DOS BOTÕES
    // =========================
    container.addEventListener('click', (e) => {

        const card = e.target.closest('.card');
        if (!card) return;

        const index = Number(card.dataset.index);

        // VER MAIS / MENOS
        if (e.target.classList.contains('ver-mais')) {
            const ul = card.querySelector('.itens-lista');

            if (ul.classList.contains('fechado')) {
                ul.classList.remove('fechado');
                e.target.textContent = 'Ver menos';
            } else {
                ul.classList.add('fechado');
                e.target.textContent = 'Ver mais';
            }
        }

        // EDITAR OBSERVAÇÃO
        if (e.target.classList.contains('editar-obs')) {
            const textarea = card.querySelector('.observacao');
            const salvarBtn = card.querySelector('.salvar-obs');

            textarea.disabled = false;
            textarea.focus();

            e.target.style.display = 'none';
            salvarBtn.style.display = 'inline-block';
        }

        // SALVAR OBSERVAÇÃO
        if (e.target.classList.contains('salvar-obs')) {
            const textarea = card.querySelector('.observacao');
            const editarBtn = card.querySelector('.editar-obs');

            listas[index].observacao = textarea.value;

            localStorage.setItem('listas', JSON.stringify(listas));

            textarea.disabled = true;

            e.target.style.display = 'none';
            editarBtn.style.display = 'inline-block';

            alert('Observação salva ✅');
        }

        // DELETAR LISTA
        if (e.target.classList.contains('deletar-lista')) {
            const confirmar = confirm('Deseja realmente apagar esta lista?');

            if (!confirmar) return;

            listas.splice(index, 1);
            localStorage.setItem('listas', JSON.stringify(listas));

            renderizar();
        }
    });
});
