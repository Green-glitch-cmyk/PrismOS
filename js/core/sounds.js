const Sounds = {
    _cache: {},

    _get: function(name) {
        if (!this._cache[name]) {
            this._cache[name] = new Audio(`assets/sounds/${name}.mp3`);
            this._cache[name].preload = 'auto';
        }
        return this._cache[name];
    },

    play: function(name, volume = 0.6) {
        try {
            const a = this._get(name);
            a.volume = volume;
            a.currentTime = 0;
            const p = a.play();
            if (p && p.catch) p.catch(() => { /* автоплей заблокирован до первого клика */ });
        } catch (e) {
            // тихо игнорируем — звук не критичен
        }
    },

    startup: function() { this.play('startup', 0.5); },
    error:   function() { this.play('error',   0.5); },
    notify:  function() { this.play('notify',  0.4); },
    button:  function() { this.play('button',  0.4); },

    _init: function() {
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('button, .btn-metro, [role="button"], .win-settings__item, .win-explorer__tab, .win-explorer__tree-item, .win-explorer__crumb, .win-explorer__nav-btn, .context-menu-item, .modal-btn, .taskbar-item, .desktop-icon');
            if (btn) {
                this.button();
            }
        }, true);
    },
};

document.addEventListener('DOMContentLoaded', () => Sounds._init());