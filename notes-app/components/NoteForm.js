class NoteForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        this.shadowRoot.innerHTML = `
        <style>
            form {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                margin-bottom: 1.5rem;
                background-color: #fff;
                padding: 1rem;
                border-radius: 8px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }

            input, textarea {
                padding: 0.5rem;
                font-size: 1rem;
                border: 1px solid #ccc;
                border-radius: 4px;
                background-color: #fff;
                color: #333;
            }

            input:invalid, textarea:invalid {
                border-color: red;
            }

            .error {
                color: red;
                font-size: 0.8rem;
            }

            button {
                align-self: flex-start;
                padding: 0.5rem 1rem;
                background-color: #28a745;
                color: white;
                border: none;
                border-radius: 4px;
                font-size: 1rem;
                cursor: pointer;
            }

            /* Dark Mode Styling */
            :host-context(.dark-mode) form {
                background-color: #1f1f1f;
                color: #e0e0e0;
            }

            :host-context(.dark-mode) input,
            :host-context(.dark-mode) textarea {
                background-color: #2a2a2a;
                color: #f5f5f5;
                border-color: #555;
            }

            :host-context(.dark-mode) input::placeholder,
            :host-context(.dark-mode) textarea::placeholder {
                color: #bbb;
            }
        </style>

        <form novalidate>
            <input type="text" id="title" placeholder="Judul catatan" required />
            <textarea id="body" rows="4" placeholder="Isi catatan" required></textarea>
            <div class="error" id="error"></div>
            <button type="submit">Tambah Catatan</button>
        </form>
        `;
    }

    connectedCallback() {
        const form = this.shadowRoot.querySelector('form');
        const titleInput = this.shadowRoot.querySelector('#title');
        const bodyInput = this.shadowRoot.querySelector('#body');
        const errorBox = this.shadowRoot.querySelector('#error');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const title = titleInput.value.trim();
            const body = bodyInput.value.trim();

            if (!title || !body) {
                errorBox.textContent = 'Judul dan isi catatan tidak boleh kosong.';
                return;
            }

            errorBox.textContent = '';

            this.dispatchEvent(new CustomEvent('note-submit', {
                bubbles: true,
                composed: true,
                detail: {
                    title,
                    body
                }
            }));

            form.reset();
        });
    }
}

customElements.define('note-form', NoteForm);
