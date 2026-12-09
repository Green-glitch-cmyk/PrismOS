const AppLauncher = {
    apps: {
        explorer:   ExplorerApp,
        notepad:    NotepadApp,
        settings:   SettingsApp,
        about:      AboutApp,
        terminal:   TerminalApp,
        calculator: CalculatorApp,
    },

    launch: function(appId) {
        const app = this.apps[appId];
        if (!app) return;

        const existing = WindowManager.windows.find(
            w => w.app === appId && !w.element.classList.contains('hidden')
        );
        if (existing) {
            WindowManager._bringToFront(existing.id);
            return;
        }

        const winId = WindowManager.create(app.id, app.title, app.getContent());
        if (typeof app.init === 'function') {
            const winEl = WindowManager.windows.find(w => w.id === winId).element;
            app.init(winEl);
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    DesktopManager.init();

    // Восстановление обоев
    const savedWp = localStorage.getItem('prismos.wallpaper');
    if (savedWp) {
        document.getElementById('workspace').style.backgroundImage = `url('wallpapers/${savedWp}')`;
    }
});