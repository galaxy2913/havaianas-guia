document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const productList = document.getElementById('product-list');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    const noResults = document.getElementById('no-results');

    // Modal Selectors
    const modal = document.getElementById('product-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalContent = document.getElementById('modal-content');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalProfile = document.getElementById('modal-profile');
    const modalBadges = document.getElementById('modal-badges');
    const modalDica = document.getElementById('modal-dica');
    const modalTamanhos = document.getElementById('modal-tamanhos');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCloseTop = document.getElementById('modal-close-top');

    // Navigation and Views
    const navButtons = document.querySelectorAll('.nav-btn');
    const viewSections = document.querySelectorAll('.view-section');

    const searchContainer = document.getElementById('search-container');

    // MOCKS DATA
    let productsData = [
        {
            "id": 1,
            "nome": "Havaianas Top Clássica Laranja",
            "imagem": "havaianas_top.png",
            "preco": "R$ 49,90",
            "descricao": "O modelo clássico que todo mundo ama na cor vibrante que é a cara do sol e do verão brasileiro. Confortável, durável e com as tiras robustas tradicionais.",
            "perfilCliente": "Ideal para pessoas práticas e divertidas, que buscam o máximo em conforto diário para viver momentos de lazer e descanso, e adoram refletir energia pelas cores.",
            "dicaDeVenda": "Destaque a tradição e o conforto! 'Essa é a clássica que não tem erro, e o laranja vibrante levanta qualquer look no verão.'",
            "tamanhos": ["33/34", "35/36", "37/38", "39/40", "41/42", "43/44", "45/46"],
            "maisVendido": true,
            "novidade": false
        },
        {
            "id": 2,
            "nome": "Havaianas Slim Elegance",
            "imagem": "havaianas_slim.png",
            "preco": "R$ 54,90",
            "descricao": "Revolucionando o conceito de chinelo, a Slim possui solado mais estreito e tiras finas e delicadas. Perfeita para visuais minimalistas e leves.",
            "perfilCliente": "Mulheres cativantes que buscam delicadeza e versatilidade. Uma ótima opção de calçado para compor looks de praia sofisticados ou passeios urbanos relaxantes.",
            "dicaDeVenda": "Valorize a delicadeza do bico fino. 'Fica linda no pé, parece uma rasteirinha de tão delicada! Perfeita pra sair a noite ou ir a um passeio.'",
            "tamanhos": ["33/34", "35/36", "37/38", "39/40"],
            "maisVendido": true,
            "novidade": false
        },
        {
            "id": 3,
            "nome": "Havaianas Brasil Ícone",
            "imagem": "havaianas_brasil.png",
            "preco": "R$ 64,90",
            "descricao": "O grande orgulho nacional nos seus pés. Possui a bandeirinha icônica do Brasil e os tradicionais frisos laterais que expressam a identidade única da marca.",
            "perfilCliente": "Fãs leais da marca e turistas em busca de lembranças charmosas. São clientes que sentem orgulho do lifestyle tropical e buscam designs marcantes.",
            "dicaDeVenda": "Excelente opção para presente, especialmente turistas. 'Essa tem a nossa bandeirinha clássica, é o nosso símbolo maior. Todo mundo adora ganhar!'",
            "tamanhos": ["35/36", "37/38", "39/40", "41/42", "43/44"],
            "maisVendido": false,
            "novidade": false
        },
        {
            "id": 4,
            "nome": "Havaianas Square Fashion",
            "imagem": "havaianas_square.png",
            "preco": "R$ 79,90",
            "descricao": "Com design inovador de bico quadrado, ela eleva a sandália a um novo grau de modernidade, trazendo sofisticação imediata para os pés.",
            "perfilCliente": "Clientes jovens e ousados, altamente antenados às tendências da moda atual. Eles querem o frescor do chinelo com a sofisticação visual de uma rasteirinha chique.",
            "dicaDeVenda": "Foque no formato diferente. 'A bico quadrado é a maior febre nas redes sociais. Ela alonga o pé e parece muito mais com uma sandália chic do que com um chinelo.'",
            "tamanhos": ["33/34", "35/36", "37/38", "39/40"],
            "maisVendido": false,
            "novidade": true
        },
        {
            "id": 5,
            "nome": "Havaianas Slide Conforto",
            "imagem": "havaianas_slide.png",
            "preco": "R$ 89,90",
            "descricao": "O modelo Urban Slide é super tendência. Graças à sua tira única acolchoada e extremamente larga, ele proporciona uma sensação extra macia de envolvimento do pé.",
            "perfilCliente": "Adolescentes, jovens e adultos adeptos da cena streetwear, que priorizam o máximo conforto esportivo. Ideal para uso com meias nos dias frios ou rápido calce pós-treino.",
            "dicaDeVenda": "Ressalte a praticidade e uso com meias. 'É só enfiar o pé. Super confortável com essa tira com espuma, e no inverno dá pra usar com meia tranquilamente!'",
            "tamanhos": ["37/38", "39/40", "41/42", "43/44"],
            "maisVendido": false,
            "novidade": true
        }
    ];

    const faqData = [
        { q: "Qual a diferença entre a Slim e a Top?", a: "A Top possui sola mais larga e tiras mais grossas (clássica). A Slim tem a sola levemente mais afinada e tira mais delicada e fina, desenhada especialmente para pés que preferem um modelo mais elegante." },
        { q: "Como funciona a política de troca?", a: "A troca de produtos sem defeito pode ser feita em até 30 dias após a compra, desde que o produto não tenha marcas de uso no solado. Produtos com defeito na tira possuem garantia de até 90 dias." },
        { q: "Qual modelo indicar como presente genérico?", a: "A Havaianas Brasil (com a bandeirinha) ou a Havaianas Top lisa. Ambas atendem bem todos os gostos e são peças chaves que raramente causam erro." },
        { q: "O cliente provou, gostou, mas não tenho o tamanho. E agora?", a: "Primeiro sugira uma variação de cor daquele mesmo modelo. Se o cliente insistir, confira no sistema (POS) se alguma loja parceira ou nosso e-commerce tem, e direcione!" },
        { q: "Como organizar e dobrar os produtos no quiosque?", a: "Sempre agrupe por coleções. Elas devem ficar nos cabides presas no espaço 'queixo da tira', com os tamanhos menores na frente e os maiores atrás. Lisas na mesa com bicos pra frente." },
        { q: "Quais são os cuidados com o produto com Glitter/Strass?", a: "Nunca use água sanitária. Lavar com água e sabão neutro delicadamente usando uma bucha suave. Avise o cliente que o glitter pode soltar um pouco nos primeiros dias." },
        { q: "O cliente achou caro. Como respondo?", a: "Ressalte a durabilidade, versatilidade e a história original da Havaianas (não dá cheiro nem afunda). Se o foco ainda for preço, conduza para os modelos Top de cores lisas que são mais acessíveis." },
        { q: "Quais numerações formam 'pares'?", a: "As Havaianas caminham em pares duplos: 33/34, 35/36, 37/38, 39/40, 41/42 e 43/44. Certifique-se de avisar ao cliente para evitar surpresas de tamanho." },
        { q: "As solas estendem no sol?", a: "A borracha reage ao calor. Uma Havaianas que foi esquecida no painel de um carro muito quente pode sofrer deformidades encolhendo ou lasseando a tira." },
        { q: "O que é 'quebra de tira'?", a: "Se a tira estourar nos primeiros 3 meses de uso sem sinais grosseiros de raspagem ou mordidas de pet, você efetua a troca na hora preenchendo o formulário de avaliação." }
    ];

    const compareData = [
        { model: "Top Clássica", price: "R$ 49", public: "Unissex", style: "Casual", comfort: 4 },
        { model: "Slim", price: "R$ 54", public: "Feminino", style: "Delicado", comfort: 4 },
        { model: "Brasil", price: "R$ 64", public: "Turistas/Todos", style: "Identidade", comfort: 4 },
        { model: "Square", price: "R$ 79", public: "Feminino Jovem", style: "Fashion", comfort: 5 },
        { model: "Slide", price: "R$ 89", public: "Jovem/Street", style: "Esportivo", comfort: 5 },
    ];

    const guideData = [
        { step: 1, title: "Sorriso & Contato Visual", icon: "fa-face-smile", desc: "Assim que o cliente colocar um pé no quiosque, faça contato visual e ofereça um sorriso sincero.", quote: "'Olá! Bem-vindo(a) à Havaianas. Fique à vontade!'" },
        { step: 2, title: "Investigação Amigável", icon: "fa-magnifying-glass", desc: "No momento em que o cliente tocar em um produto, inicie uma aproximação.", quote: "'Lindo esse modelo, não é? O que você busca hoje? Um presente ou para você mesmo(a)?'" },
        { step: 3, title: "Apresente os Trunfos", icon: "fa-star", desc: "Mostre o que o cliente quer, mas traga até ele os destaques (Lançamentos e Mais Vendidos). Use a dica de venda de cada modelo.", quote: "'Se me permite, esse é a nova tendência bico quadrado, ele fica incrível e tá super em alta!'" },
        { step: 4, title: "O Momento da Numeração", icon: "fa-shoe-prints", desc: "Ajude na hora da medição, sempre avisando cordialmente que os modelos correm dois a dois.", quote: "'Qual numeração você costuma usar? Havaianas varia no 37/38... eu já pego o seu pra ver como fica!'" },
        { step: 5, title: "Venda Adicional (Cross-Selling)", icon: "fa-cart-plus", desc: "Quando o cliente for fechar a venda do chinelo, tente vender um acessório complementar.", quote: "'Pra montar o kit de verão perfeito, posso acrescentar esses pins maravilhosos pra customizar sua tira?'" },
        { step: 6, title: "Despedida Positiva", icon: "fa-handshake", desc: "Feche a compra reforçando que você ficará feliz com a volta dele.", quote: "'Prontinho! Excelente escolha. Aproveite a praia e volte sempre, João!'" }
    ];

    // Gamification & Session Storage
    let prog = JSON.parse(localStorage.getItem('hav_learningProgress')) || {
        welcomeShown: false,
        productsViewed: [],
        faqOpened: false,
        compareOpened: false,
        guideOpened: false
    };

    function checkWelcomeScreen() {
        if (!prog.welcomeShown) {
            const wScreen = document.getElementById('welcome-screen');
            wScreen.classList.remove('hidden');
            wScreen.classList.add('opacity-100');
            
            const closeWelcome = () => {
                wScreen.classList.remove('opacity-100');
                wScreen.classList.add('opacity-0');
                setTimeout(() => wScreen.classList.add('hidden'), 500);
                prog.welcomeShown = true;
                saveProgress();
                updateProgressBar();
            };

            wScreen.addEventListener('click', closeWelcome);
            setTimeout(closeWelcome, 3000);
        }
    }

    function saveProgress() {
        localStorage.setItem('hav_learningProgress', JSON.stringify(prog));
    }

    function updateProgressBar() {
        let score = 0;
        let total = 5 + 3; // 5 products + 3 views (faq, compare, guide)
        
        if (prog.faqOpened) score++;
        if (prog.compareOpened) score++;
        if (prog.guideOpened) score++;
        score += Math.min(prog.productsViewed.length, 5);

        const perc = Math.round((score / total) * 100);
        document.getElementById('learning-progress-bar').style.width = perc + '%';
        document.getElementById('progress-text').textContent = perc + '%';

        if (perc >= 100 && !prog.rewardShown) {
            prog.rewardShown = true;
            saveProgress();
            setTimeout(() => {
                const congratsScreen = document.getElementById('congrats-screen');
                congratsScreen.classList.remove('hidden');
                requestAnimationFrame(() => {
                    congratsScreen.classList.remove('opacity-0', 'pointer-events-none');
                    document.getElementById('congrats-content').classList.remove('scale-95');
                    document.getElementById('congrats-content').classList.add('scale-100');
                });
            }, 600);
        }
    }

    // Modal de Congrats e Reset Logic
    const congratsScreen = document.getElementById('congrats-screen');
    const resetConfirmDialog = document.getElementById('reset-confirm-dialog');
    
    document.getElementById('congrats-close-btn').addEventListener('click', () => {
        congratsScreen.classList.add('opacity-0', 'pointer-events-none');
        document.getElementById('congrats-content').classList.remove('scale-100');
        document.getElementById('congrats-content').classList.add('scale-95');
        setTimeout(() => congratsScreen.classList.add('hidden'), 300);
    });

    document.getElementById('congrats-reset-btn').addEventListener('click', () => {
        resetConfirmDialog.classList.remove('hidden');
        requestAnimationFrame(() => {
            resetConfirmDialog.classList.remove('opacity-0', 'pointer-events-none');
        });
    });

    document.getElementById('cancel-reset-btn').addEventListener('click', () => {
        resetConfirmDialog.classList.add('opacity-0', 'pointer-events-none');
        setTimeout(() => resetConfirmDialog.classList.add('hidden'), 300);
    });

    document.getElementById('confirm-reset-btn').addEventListener('click', () => {
        localStorage.removeItem('hav_learningProgress');
        location.reload();
    });

    // Service Worker Registration for PWA Offline Capability
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./service-worker.js')
                .then(reg => console.log('Service Worker registrado: ', reg.scope))
                .catch(err => console.log('Falha no Service Worker: ', err));
        });
    }

    // PWA Install Prompt
    let deferredPrompt;
    const installBtn = document.getElementById('install-btn');
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installBtn.classList.remove('hidden');
    });

    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                installBtn.classList.add('hidden');
            }
            deferredPrompt = null;
        }
    });

    // Navigation Logic
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            // Switch active button styles
            navButtons.forEach(b => {
                b.classList.remove('active', 'text-havorange-500', 'opacity-100');
                b.classList.add('opacity-60', 'text-white');
            });
            btn.classList.remove('opacity-60', 'text-white');
            btn.classList.add('active', 'text-havorange-500', 'opacity-100');

            // Hide/Show Search Header Bar
            if (targetId === 'view-products') {
                searchContainer.style.display = 'block';
            } else {
                searchContainer.style.display = 'none';
            }

            // Switch views
            viewSections.forEach(sec => {
                if(sec.id === targetId) {
                    sec.classList.remove('hidden');
                    sec.classList.add('block');
                } else {
                    sec.classList.add('hidden');
                    sec.classList.remove('block');
                }
            });

            window.scrollTo({ top: 0, behavior: 'instant' });

            // Progress tracking
            if (targetId === 'view-faq' && !prog.faqOpened) { prog.faqOpened = true; saveProgress(); updateProgressBar(); }
            if (targetId === 'view-compare' && !prog.compareOpened) { prog.compareOpened = true; saveProgress(); updateProgressBar(); }
            if (targetId === 'view-guide' && !prog.guideOpened) { prog.guideOpened = true; saveProgress(); updateProgressBar(); }
        });
    });

    // Fetch and Load Products (Direct from variable)
    function loadProducts() {
        renderProducts(productsData);
        loading.classList.add('hidden');
    }

    // Render Product Cards
    function renderProducts(products) {
        productList.innerHTML = '';
        if (products.length === 0) {
            noResults.classList.remove('hidden');
            setTimeout(() => noResults.style.opacity = '1', 50);
        } else {
            noResults.classList.add('hidden');
            noResults.style.opacity = '0';

            products.forEach((product, index) => {
                const card = document.createElement('div');
                card.className = 'glass rounded-3xl overflow-hidden flex cursor-pointer transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] slide-up bg-white group border border-gray-100';
                card.style.animationDelay = `${index * 0.08}s`;

                let badgesHtml = '';
                if(product.maisVendido) {
                    badgesHtml += `<span class="bg-orange-50 text-havorange-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-orange-100 uppercase tracking-widest"><i class="fa-solid fa-fire mr-1"></i> Mais Vendido</span>`;
                }
                if(product.novidade) {
                    badgesHtml += `<span class="bg-green-50 text-green-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-green-100 uppercase tracking-widest"><i class="fa-solid fa-sparkles mr-1"></i> Novidade</span>`;
                }

                card.innerHTML = `
                    <div class="w-32 bg-gray-50/50 flex flex-col items-center justify-center shrink-0 p-3 relative">
                        <img src="${product.imagem}" alt="${product.nome}" class="w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" loading="lazy" onerror="this.src='https://placehold.co/400x400/FFF/FF6B00?text=Sem+Foto'">
                    </div>
                    <div class="p-4 flex flex-col justify-center w-full border-l border-gray-50">
                        <div class="flex flex-wrap gap-1 mb-2">${badgesHtml}</div>
                        <h3 class="text-lg font-bold text-havblue-500 leading-tight mb-1">${product.nome}</h3>
                        <p class="text-sm text-havblue-500/60 line-clamp-2 leading-relaxed mb-3 font-medium">${product.descricao}</p>
                        <div class="flex justify-between items-center mt-auto">
                            <span class="font-extrabold text-havorange-600 text-lg">${product.preco}</span>
                            <div class="w-8 h-8 rounded-full bg-blue-50 text-havblue-500 flex items-center justify-center group-hover:bg-havblue-500 group-hover:text-white transition-colors duration-300">
                                <i class="fa-solid fa-arrow-right text-sm"></i>
                            </div>
                        </div>
                    </div>
                `;
                card.addEventListener('click', () => openModal(product));
                productList.appendChild(card);
            });
        }
    }

    // Render FAQ
    function renderFAQ() {
        const fList = document.getElementById('faq-list');
        fList.innerHTML = '';
        faqData.forEach((f) => {
            fList.innerHTML += `
                <div class="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col transition-all group faq-item">
                    <button class="flex items-center justify-between p-4 focus:outline-none w-full text-left" onclick="this.nextElementSibling.classList.toggle('hidden'); this.querySelector('.fa-chevron-down').classList.toggle('rotate-180')">
                        <span class="font-bold text-havblue-500 pr-2">${f.q}</span>
                        <i class="fa-solid fa-chevron-down text-havorange-500 transition-transform"></i>
                    </button>
                    <div class="hidden px-4 pb-4 pt-1 text-havblue-500/80 font-medium text-sm leading-relaxed border-t border-gray-50/50">
                        ${f.a}
                    </div>
                </div>
            `;
        });
    }

    function renderCompare() {
        const cTbody = document.getElementById('compare-tbody');
        cTbody.innerHTML = '';
        compareData.forEach((c) => {
            let stars = '';
            for(let i=0; i<5; i++){
                stars += `<i class="fa-solid fa-star ${i < c.comfort ? 'text-havorange-500' : 'text-gray-200'} text-xs"></i>`;
            }
            cTbody.innerHTML += `
                <tr class="hover:bg-gray-50 transition-colors">
                    <td class="p-4 font-bold text-havblue-500">${c.model}</td>
                    <td class="p-4 font-extrabold text-havorange-500 whitespace-nowrap">${c.price}</td>
                    <td class="p-4 text-havblue-500/80 font-medium">${c.public}</td>
                    <td class="p-4 text-havblue-500/80 font-medium whitespace-nowrap">${c.style}</td>
                    <td class="p-4 whitespace-nowrap flex mt-1">${stars}</td>
                </tr>
            `;
        });
    }

    function renderGuide() {
        const gList = document.getElementById('guide-list');
        gList.innerHTML = '';
        guideData.forEach((g) => {
            gList.innerHTML += `
                <div class="relative flex items-center group">
                    <div class="bg-havorange-500 w-10 h-10 rounded-full border-4 border-white shadow-sm flex items-center justify-center shrink-0 z-10 text-white font-bold text-sm">
                        <i class="fa-solid ${g.icon}"></i>
                    </div>
                    <div class="ml-4 w-full">
                        <div class="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 slide-up group-hover:-translate-y-1 transition-transform cursor-default">
                            <h4 class="font-bold text-havblue-500 text-lg mb-1">${g.step}. ${g.title}</h4>
                            <p class="text-sm font-medium text-havblue-500/70 mb-3 leading-relaxed">${g.desc}</p>
                            <div class="bg-blue-50/50 p-3 rounded-xl border border-blue-100 flex gap-3 items-start">
                                <i class="fa-solid fa-comment-dots text-havorange-500 mt-1"></i>
                                <span class="text-xs text-havblue-500 font-bold italic leading-relaxed">${g.quote}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    // Live Search functionality
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        if (searchTerm.length > 0) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }

        const filtered = productsData.filter(product =>
            product.nome.toLowerCase().includes(searchTerm) ||
            product.descricao.toLowerCase().includes(searchTerm) ||
            product.perfilCliente.toLowerCase().includes(searchTerm) ||
            (product.dicaDeVenda && product.dicaDeVenda.toLowerCase().includes(searchTerm))
        );
        renderProducts(filtered);
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        renderProducts(productsData);
        searchInput.focus();
    });

    // Bottom Sheet Modal Logic
    function openModal(product) {
        modalImage.src = product.imagem;
        modalImage.onerror = function () { this.src = 'https://placehold.co/400x400/FFF/FF6B00?text=Sem+Foto' };
        modalTitle.textContent = product.nome;
        modalPrice.textContent = product.preco;
        modalDesc.textContent = product.descricao;
        modalProfile.textContent = product.perfilCliente;

        // Limpar badges e adicionar se houver
        modalBadges.innerHTML = '';
        if(product.maisVendido) {
            modalBadges.innerHTML += `<span class="bg-orange-50 text-havorange-600 text-xs font-bold px-3 py-1 rounded-full border border-orange-100 uppercase tracking-widest shadow-sm"><i class="fa-solid fa-fire mr-1"></i> Mais Vendido</span>`;
        }
        if(product.novidade) {
            modalBadges.innerHTML += `<span class="bg-green-50 text-green-600 text-xs font-bold px-3 py-1 rounded-full border border-green-100 uppercase tracking-widest shadow-sm"><i class="fa-solid fa-sparkles mr-1"></i> Novidade</span>`;
        }

        modalDica.textContent = product.dicaDeVenda || "Nenhuma dica disponível para este momento.";
        
        modalTamanhos.innerHTML = '';
        if(product.tamanhos && product.tamanhos.length > 0) {
            product.tamanhos.forEach(t => {
                modalTamanhos.innerHTML += `<span class="border border-blue-100/60 text-havblue-500 bg-white shadow-sm font-bold text-xs px-2.5 py-1.5 rounded-lg">${t}</span>`;
            });
        }

        modal.classList.remove('hidden');

        requestAnimationFrame(() => {
            modalBackdrop.classList.remove('opacity-0');
            modalContent.classList.remove('translate-y-full');
        });

        document.body.style.overflow = 'hidden'; 

        // Gamification / Progress Tracking
        if (!prog.productsViewed.includes(product.id)) {
            prog.productsViewed.push(product.id);
            saveProgress();
            updateProgressBar();
        }
    }

    function closeModal() {
        modalBackdrop.classList.add('opacity-0');
        modalContent.classList.add('translate-y-full');

        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 400);
    }

    modalBackdrop.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalCloseTop.addEventListener('click', closeModal);

    // Swipe down para fechar o Modal Bottom Sheet
    let startY = 0;
    let currentY = 0;

    modalContent.addEventListener('touchstart', (e) => {
        const contentScroll = modalContent.querySelector('.custom-scrollbar');
        if (contentScroll.scrollTop === 0) {
            startY = e.touches[0].clientY;
        }
    }, { passive: true });

    modalContent.addEventListener('touchmove', (e) => {
        if (startY > 0) {
            currentY = e.touches[0].clientY;
            if (currentY > startY) {
                const walk = currentY - startY;
                modalContent.style.transform = `translateY(${walk}px)`;
                modalContent.style.transition = 'none';
                if (walk > 20) e.preventDefault();
            }
        }
    }, { passive: false });

    modalContent.addEventListener('touchend', () => {
        if (startY > 0 && currentY > startY) {
            if (currentY - startY > 120) {
                modalContent.style.transform = '';
                modalContent.style.transition = '';
                closeModal();
            } else {
                modalContent.style.transform = '';
                modalContent.style.transition = '';
            }
        }
        startY = 0;
        currentY = 0;
    });

    // START
    checkWelcomeScreen();
    renderFAQ();
    renderCompare();
    renderGuide();
    loadProducts();
    updateProgressBar();
});
