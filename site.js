document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const overlay = document.getElementById('mobile-menu-overlay');
    const panel = document.getElementById('mobile-menu-panel');
    const openBtns = [document.getElementById('open-mobile-menu'), document.getElementById('open-mobile-menu-bottom')];
    const closeBtn = document.getElementById('close-mobile-menu');

    function openMenu() {
        overlay.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            panel.classList.remove('translate-y-full');
        }, 10);
        document.body.classList.add('overflow-hidden');
    }

    function closeMenu() {
        overlay.classList.add('opacity-0');
        panel.classList.add('translate-y-full');
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
        document.body.classList.remove('overflow-hidden');
    }

    openBtns.forEach(btn => btn?.addEventListener('click', openMenu));
    closeBtn?.addEventListener('click', closeMenu);
    overlay?.addEventListener('click', (e) => {
        if (e.target === overlay) closeMenu();
    });

    // Protection Script (Anti-Copy)
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.onkeydown = function(e) {
        if (e.keyCode == 123) { return false; } // F12
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { return false; } // Ctrl+Shift+I
        if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { return false; } // Ctrl+Shift+J
        if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { return false; } // Ctrl+U
    }
});
