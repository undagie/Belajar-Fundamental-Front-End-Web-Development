class FilterBar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.shadowRoot.innerHTML = `
        <style>
            :host-context(.dark-mode) button {
            background-color: #333;
                color: #eee;
            }

            :host-context(.dark-mode) button.active {
                background-color: #555;
            }

            .filters {
                display: flex;
                gap: 0.5rem;
                margin-bottom: 1rem;
                flex-wrap: wrap;
            }

            button {
                padding: 0.4rem 0.8rem;
                border: none;
                border-radius: 4px;
                background-color: #007bff;
                color: white;
                font-size: 0.9rem;
                cursor: pointer;
            }

            button.active {
                background-color: #0056b3;
            }
        </style>

        <div class="filters">
            <button class="filter-button" data-filter="all">Semua</button>
            <button class="filter-button" data-filter="active">Aktif</button>
            <button class="filter-button" data-filter="archived">Arsip</button>
        </div>
        `;
  }

  connectedCallback() {
    const buttons = this.shadowRoot.querySelectorAll('.filter-button');
    const allButton = this.shadowRoot.querySelector('[data-filter="all"]');
    allButton.classList.add('active');

    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        this.dispatchEvent(
          new CustomEvent('filter-changed', {
            bubbles: true,
            composed: true,
            detail: { filter },
          }),
        );
      }),
    );
  }
}

customElements.define('filter-bar', FilterBar);
