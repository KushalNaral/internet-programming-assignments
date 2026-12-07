class CourseCard extends HTMLElement {
  static observedAttributes = ["title", "duration", "level"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    if (this.shadowRoot.querySelector(".course-card__title")) {
      this.updateContent();
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="./css/main.css">

      <article class="course-card">
        <h2 class="course-card__title"></h2>

        <p class="course-card__info"></p>

        <p class="course-card__description">
          <slot></slot>
        </p>
      </article>
    `;

    this.updateContent();
  }

  updateContent() {
    const title = this.getAttribute("title") || "N/A";
    const duration = this.getAttribute("duration") || "N/A";
    const level = this.getAttribute("level") || "N/A";

    this.shadowRoot.querySelector(".course-card__title").textContent = title;

    this.shadowRoot.querySelector(".course-card__info").textContent =
      `Duration: ${duration} | Level: ${level}`;
  }
}

customElements.define("course-card", CourseCard);
