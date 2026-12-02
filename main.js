document.addEventListener('DOMContentLoaded', () => {
    // 1. Troca o Banner Principal ao clicar em um filme ou série
    const cards = document.querySelectorAll('.card');
    const banner = document.querySelector('.banner');
    const bannerTitulo = document.querySelector('.banner-info h1');
    const bannerDesc = document.querySelector('.banner-info p');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const imgEl = card.querySelector('img');
            const h3El = card.querySelector('h3');
            const spanEl = card.querySelector('span');

            if (imgEl && banner) {
                banner.style.backgroundImage = `url('${imgEl.src}')`;
            }
            if (h3El && bannerTitulo) {
                bannerTitulo.innerText = h3El.innerText;
            }
            if (h3El && spanEl && bannerDesc) {
                bannerDesc.innerText = `Você selecionou "${h3El.innerText}" (${spanEl.innerText}). Clique em Assistir para começar.`;
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // 2. Abre o Vídeo dentro do site ao clicar em "ASSISTIR"
    const btnAssistir = document.getElementById('btnAssistir');
    const modal = document.getElementById('videoModal');
    const fecharModal = document.getElementById('fecharModal');
    const youtubePlayer = document.getElementById('youtubePlayer');

    // IMPORTANTE: O YouTube exige o formato "/embed/ID_DO_VIDEO" para funcionar no iframe
    const videoUrl = "https://youtube.com";

    if (btnAssistir && modal && youtubePlayer) {
        btnAssistir.addEventListener('click', (e) => {
            e.preventDefault();
            youtubePlayer.src = videoUrl;
            modal.style.display = 'flex';
        });
    }

    // Fecha o vídeo no botão X e para o som
    if (fecharModal && modal && youtubePlayer) {
        fecharModal.addEventListener('click', () => {
            modal.style.display = 'none';
            youtubePlayer.src = ""; 
        });
    }

    // Fecha o vídeo se clicar fora da tela do player
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            if (youtubePlayer) youtubePlayer.src = "";
        }
    });

    // 3. Botão "Minha Lista" interativo
    const btnLista = document.getElementById('btnLista');

    if (btnLista) {
        btnLista.addEventListener('click', (e) => {
            e.preventDefault();
            if (btnLista.innerText.includes('+')) {
                btnLista.innerText = '✓ SALVO NA LISTA';
                btnLista.style.backgroundColor = '#28a745';
            } else {
                btnLista.innerText = '+ MINHA LISTA';
                btnLista.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
            }
        });
    }

    // 4. Escurece a barra superior ao rolar a página
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = '#0b0b0c';
            } else {
                navbar.style.background = 'linear-gradient(to bottom, rgba(0, 0, 0, 0.95), transparent)';
            }
        }
    });
});
