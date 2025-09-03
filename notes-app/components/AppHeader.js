class AppHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        this.shadowRoot.innerHTML = `
        <style>
            :host {
                display: block;
                padding: 1rem;
                background-color: var(--header-bg, #4a90e2);
                color: white;
                text-align: center;
                font-size: 1.5rem;
                font-weight: bold;
                border-radius: 8px;
            }

            .mode-toggle {
                margin-top: 0.5rem;
                padding: 0.4rem 1rem;
                font-size: 0.9rem;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                background-color: white;
                color: #333;
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
            }

            ph-moon, ph-sun {
                width: 20px;
                height: 20px;
            }

            :host-context(.dark-mode) .mode-toggle {
                background-color: #2a2a2a;
                color: #f5f5f5;
            }

            :host-context(.dark-mode) .mode-toggle:hover {
                background-color: #3a3a3a;
            }
        </style>

        <div>
            Notes App
            <br />
            <button id="toggleTheme" class="mode-toggle">
            <ph-moon id="themeIcon"></ph-moon>
            <span class="label">Dark Mode</span>
            </button>
        </div>
        `;
    }

    connectedCallback() {
        this.toggleButton = this.shadowRoot.querySelector('#toggleTheme');
        this.iconElement = this.shadowRoot.querySelector('#themeIcon');
        this.labelSpan = this.shadowRoot.querySelector('.label');

        this.toggleButton.addEventListener('click', () => {
            const html = document.documentElement;
            const isDark = html.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            this.updateThemeButton(isDark);
        });

        const savedTheme = localStorage.getItem('theme');
        const isDark = savedTheme === 'dark';
        if (isDark) {
            document.documentElement.classList.add('dark-mode');
        }
        this.updateThemeButton(isDark);
    }

    updateThemeButton(isDark) {
        if (isDark) {
            this.iconElement.outerHTML = '<ph-sun id="themeIcon"></ph-sun>';
            this.labelSpan.textContent = 'Light Mode';
        } else {
            this.iconElement.outerHTML = '<ph-moon id="themeIcon"></ph-moon>';
            this.labelSpan.textContent = 'Dark Mode';
        }
        this.iconElement = this.shadowRoot.querySelector('#themeIcon');
    }
}

customElements.define('app-header', AppHeader);