const grupos = ordenarGruposPorNome([
    { nome: "Biomedicina (Nível Nacional)", link: "https://chat.whatsapp.com/ENaZOmMvFFv7vDnsNOqSrg" },
    { nome: "Biomedicina", link: "https://chat.whatsapp.com/GZS4bEVDpYvDdGpJFEmyPA" },
    { nome: "Biomed Castanhal", link: "https://chat.whatsapp.com/DfUCvqvvmPQ9AfxVfi7i2z?mode=r_c" },
    { nome: "Grupo Geral de Pedagogia", link: "https://chat.whatsapp.com/EXkVfsSnREIKNXiiAo1VEe" },
    { nome: "Ciência da Computação", link: "https://chat.whatsapp.com/B4sg9PECdvq11KWXQHOJn5" },
])

const container = document.getElementById('lista-grupos');
const inputBusca = document.getElementById('busca');

function renderGrupos(lista) {
    container.innerHTML = ''; // limpa os cards atuais

    lista.forEach(grupo => {
        const card = document.createElement('div');
        card.className = `
      bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between
      transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl
    `;

        card.innerHTML = `
      <h2 class="text-lg font-semibold text-gray-900 mb-4">
        ${grupo.nome}
      </h2>
      <a href="${grupo.link}" target="_blank"
        class="inline-flex items-center justify-center gap-2 px-4 py-2
               bg-whatsapp text-white font-medium rounded-xl shadow-md
               hover:bg-green-500 transition-colors duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" 
             fill="currentColor" 
             viewBox="0 0 24 24" 
             class="w-5 h-5">
          <path d="M20.52 3.48A11.87 11.87 0 0012 .01C5.37.01 0 5.38 0 12a11.9 11.9 0 001.67 6.09L.05 24l6.19-1.6A11.9 11.9 0 0012 24c6.63 0 12-5.37 12-12a11.86 11.86 0 00-3.48-8.52zm-8.52 18.48a9.88 9.88 0 01-5.05-1.38l-.36-.22-3.68.96.98-3.59-.23-.37A9.86 9.86 0 012 12c0-5.51 4.49-10 10-10 2.68 0 5.2 1.04 7.07 2.93A9.88 9.88 0 0122 12c0 5.51-4.49 10-10 10zm5.61-7.55c-.31-.16-1.83-.9-2.12-1-.28-.1-.49-.15-.7.15s-.8 1-.98 1.2-.36.23-.67.08a8.14 8.14 0 01-2.39-1.48 9.03 9.03 0 01-1.66-2.06c-.18-.31 0-.48.13-.63.14-.14.31-.36.46-.54.15-.18.2-.31.31-.51.1-.21.05-.39-.02-.54-.08-.16-.7-1.7-.95-2.34-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39s-1.08 1.06-1.08 2.6 1.11 3.01 1.27 3.22c.16.21 2.19 3.33 5.31 4.67.74.32 1.31.51 1.76.65.74.23 1.42.2 1.95.12.59-.09 1.83-.75 2.09-1.48.26-.74.26-1.37.18-1.48-.07-.11-.28-.17-.59-.33z"/>
        </svg>
        Entrar no grupo
      </a>
    `;

        container.appendChild(card);
    });

    // Se não encontrar grupos, mostra mensagem
    if (lista.length === 0) {
        container.innerHTML = `
      <div class="col-span-full text-center text-gray-500">
        Nenhum grupo encontrado.
      </div>
    `;
    }
}

// Renderiza todos os grupos inicialmente
renderGrupos(grupos);

// Filtro conforme digita
inputBusca.addEventListener('input', () => {
    const termo = inputBusca.value.toLowerCase();
    const filtrados = grupos.filter(g => g.nome.toLowerCase().includes(termo));
    renderGrupos(filtrados);
});

function ordenarGruposPorNome(grupos) {
    return grupos.sort((a, b) =>
        a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
    );
}