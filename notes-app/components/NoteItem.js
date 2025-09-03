class NoteItem extends HTMLElement {
    static get observedAttributes() {
        return ['id', 'title', 'body', 'createdat', 'archived'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const title = this.getAttribute('title') || 'No Title';
        const body = this.getAttribute('body') || 'No Content';
        const createdAt = new Date(this.getAttribute('createdat')).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
        const archived = this.getAttribute('archived') === 'true';

        this.shadowRoot.innerHTML = `
        <style>
            :host {
                display: block;
                border: 1px solid #ccc;
                border-radius: 8px;
                padding: 1rem;
                background-color: #fff;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                transition: 0.3s;
            }

            :host-context(.dark-mode) {
                background-color: #1f1f1f;
                color: #e0e0e0;
                border-color: #444;
            }


            h3 {
                margin-top: 0;
                font-size: 1.2rem;
            }

            p {
                font-size: 0.9rem;
            }

            .note-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-top: 1rem;
            }

            .note-footer small {
                color: #999;
            }

            button {
                padding: 4px 8px;
                font-size: 0.8rem;
                margin-left: 0.5rem;
                border: none;
                border-radius: 4px;
                cursor: pointer;
            }

            button.archive {
                background-color: #f0ad4e;
                color: white;
            }

            button.delete {
                background-color: #d9534f;
                color: white;
            }
        </style>
        <div>
            <h3>${title}</h3>
            <p>${body}</p>
            <div class="note-footer">
            <small>${createdAt}</small>
            <div>
                <button class="archive">${archived ? 'Kembalikan' : 'Arsipkan'}</button>
                <button class="delete">Hapus</button>
            </div>
            </div>
        </div>
    `;

        this.shadowRoot.querySelector('.archive').onclick = () => {
            this.dispatchEvent(new CustomEvent('note-archive', {
                bubbles: true,
                detail: { id: this.getAttribute('id') },
            }));
        };

        this.shadowRoot.querySelector('.delete').onclick = () => {
            this.dispatchEvent(new CustomEvent('note-delete', {
                bubbles: true,
                detail: { id: this.getAttribute('id') },
            }));
        };
    }

    connectedCallback() {
        this.render();
    }
}

customElements.define('note-item', NoteItem);
