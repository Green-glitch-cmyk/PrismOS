// ============================================================
// МЕНЮ ПУСК — в стиле Windows 11
// ============================================================

const StartMenu = {
    _menu: null,
    _isOpen: false,
    _allApps: [
        { id: 'explorer',   icon: 'fa-folder-open',  label: 'Проводник' },
        { id: 'notepad',    icon: 'fa-note-sticky',   label: 'Блокнот' },
        { id: 'terminal',   icon: 'fa-terminal',      label: 'Терминал' },
        { id: 'calculator', icon: 'fa-calculator',    label: 'Калькулятор' },
        { id: 'settings',   icon: 'fa-gear',          label: 'Параметры' },
        { id: 'about',      icon: 'fa-circle-info',   label: 'О системе' },
    ],

    _pinnedApps: [
        { id: 'explorer',   icon: 'fa-folder-open',  label: 'Проводник' },
        { id: 'notepad',    icon: 'fa-note-sticky',   label: 'Блокнот' },
        { id: 'terminal',   icon: 'fa-terminal',      label: 'Терминал' },
        { id: 'calculator', icon: 'fa-calculator',    label: 'Калькулятор' },
        { id: 'settings',   icon: 'fa-gear',          label: 'Параметры' },
        { id: 'about',      icon: 'fa-circle-info',   label: 'О системе' },
    ],

    init: function() {
        this._menu = document.getElementById('start-menu');
        if (!this._menu) return;

        this._renderPinned();
        this._renderAllApps();
        this._bindEvents();

        // Имя пользователя
        const username = localStorage.getItem('prismos.username') || 'Пользователь';
        const nameEl = document.getElementById('start-username');
        if (nameEl) nameEl.textContent = username;

        // Кнопка выключения
        document.getElementById('start-power').addEventListener('click', (e) => {
            e.stopPropagation();
            this.shutdown();
        });
    },

    _renderPinned: function(filter = '') {
        const container = document.getElementById('start-pinned');
        if (!container) return;
        const f = filter.trim().toLowerCase();
        const apps = this._pinnedApps.filter(a => !f || a.label.toLowerCase().includes(f));

        container.innerHTML = apps.map(app => `
            <button class="start-menu__pinned-item" data-app="${app.id}" title="${app.label}">
                <i class="fas ${app.icon}"></i>
                <span>${app.label}</span>
            </button>
        `).join('');

        container.querySelectorAll('.start-menu__pinned-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this._launch(btn.dataset.app);
                this.close();
            });
        });
    },

    _renderAllApps: function(filter = '') {
        const container = document.getElementById('start-all-apps');
        if (!container) return;
        const f = filter.trim().toLowerCase();
        const apps = this._allApps.filter(a => !f || a.label.toLowerCase().includes(f));

        container.innerHTML = apps.map(app => `
            <button class="start-menu__app-item" data-app="${app.id}">
                <i class="fas ${app.icon}"></i>
                <span>${app.label}</span>
            </button>
        `).join('');

        container.querySelectorAll('.start-menu__app-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this._launch(btn.dataset.app);
                this.close();
            });
        });
    },

    _launch: function(appId) {
        if (AppLauncher && AppLauncher.apps[appId]) {
            AppLauncher.launch(appId);
        }
    },

    _bindEvents: function() {
        // Поиск
        const searchInput = document.getElementById('start-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this._renderPinned(searchInput.value);
                this._renderAllApps(searchInput.value);
            });
        }
    },

    open: function() {
        if (this._isOpen) return;
        this._menu.classList.remove('hidden');
        requestAnimationFrame(() => {
            this._menu.classList.add('show');
        });
        this._isOpen = true;

        // Фокус на поиск
        const searchInput = document.getElementById('start-search-input');
        if (searchInput) setTimeout(() => searchInput.focus(), 100);
    },

    close: function() {
        if (!this._isOpen) return;
        this._menu.classList.remove('show');
        setTimeout(() => {
            this._menu.classList.add('hidden');
        }, 200);
        this._isOpen = false;
    },

    toggle: function() {
        if (this._isOpen) {
            this.close();
        } else {
            this.open();
        }
    },

    shutdown: function() {
        if (confirm('Выключить PrismOS?')) {
            document.body.innerHTML = `
                <div style="
                    display:flex; align-items:center; justify-content:center;
                    height:100vh; background:#000; color:#888;
                    font-family:'Segoe UI',sans-serif; font-size:18px;
                ">
                    Система выключена. Обновите страницу для перезагрузки.
                </div>
            `;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => StartMenu.init());

// Закрытие по клику вне меню (только на document — не на кнопки)
document.addEventListener('click', (e) => {
    if (!StartMenu._isOpen) return;
    if (StartMenu._menu.contains(e.target)) return;
    const startBtn = document.getElementById('start-button');
    if (startBtn && (startBtn === e.target || startBtn.contains(e.target))) return;
    StartMenu.close();
});

// Закрытие по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && StartMenu._isOpen) {
        StartMenu.close();
    }
});
