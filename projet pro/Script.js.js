// année dynamique
    document.getElementById('year').textContent = new Date().getFullYear();

    // menu mobile
    const mobileBtn = document.getElementById('mobileBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    mobileBtn.addEventListener('click', () => {
      const open = mobileMenu.style.display === 'block';
      mobileMenu.style.display = open ? 'none' : 'block';
      mobileBtn.setAttribute('aria-expanded', String(!open));
    });

    // cookie banner simple
    const cookieKey = 'cookie-consent-v1';
    const cookie = document.getElementById('cookie');
    const showCookie = () => { if(!localStorage.getItem(cookieKey)) cookie.style.display = 'block'; };
    const accept = () => { localStorage.setItem(cookieKey,'accepted'); cookie.style.display='none'; };
    const decline = () => { localStorage.setItem(cookieKey,'declined'); cookie.style.display='none'; };
    document.getElementById('cookieAccept').addEventListener('click', accept);
    document.getElementById('cookieDecline').addEventListener('click', decline);
    showCookie();