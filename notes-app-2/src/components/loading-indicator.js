class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .loader {
          border: 8px solid #f3f3f3; /* Light Grey */
          border-top: 8px solid #3498db; /* Blue */
          border-radius: 50%;
          width: 50px;
          height: 50px;
          animation: spin 1s linear infinite;
          margin: 20px auto;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        :host([hidden]) { 
          display: none; 
        }
      </style>
      <div class="loader"></div>
    `;
  }
}

customElements.define('loading-indicator', LoadingIndicator);
