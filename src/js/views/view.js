import icons from 'url:../../img/icons.svg';

export default class View {
  _data;

  render(data, render = true) {
    if (!data || (Array.isArray(data) && data.length === 0))
      return this.renderError();
    this._data = data;
    const markup = this._generateMarkup();
    if (!render) return markup;

    this._clear();
    this._parentEL.insertAdjacentHTML('afterbegin', markup);
  }

  _clear() {
    this._parentEL.innerHTML = '';
  }

  renderSpinner() {
    const markup = `       <div class="spinner">
        <svg>
        <use href="${icons}#icon-loader"></use>
        </svg>
        </div> `;

    this._clear();
    this._parentEL.insertAdjacentHTML('afterbegin', markup);
  }

  update(data) {
    this._data = data;
    const newMarkup = this._generateMarkup();
    const newDOM = document.createRange().createContextualFragment(newMarkup);
    const newElement = Array.from(newDOM.querySelectorAll('*'));
    const curElemente = Array.from(this._parentEL.querySelectorAll('*'));
    // console.log(curElemente);
    // console.log(newElement);
    newElement.forEach((newEl, i) => {
      const curEl = curElemente[i];
      //nodeValue return only the text conteret of the node or elemnte
      //update TEXT
      if (
        !newEl.isEqualNode(curEl) &&
        newEl.firstChild?.nodeValue.trim() !== ''
      ) {
        curEl.textContent = newEl.textContent;
      }
      //update attributes
      if (!newEl.isEqualNode(curEl)) {
        Array.from(newEl.attributes).forEach(att => {
          curEl.setAttribute(att.name, att.value);
        });
      }
    });
  }

  renderError(message = this._errorMassage) {
    const markup = `<div class="error">
        <div>
                  <svg>
                    <use href="${icons}#icon-alert-triangle"></use>
                    </svg>
                </div>
                <p>${message}</p>
                </div>`;
    this._clear();
    this._parentEL.insertAdjacentHTML('afterbegin', markup);
  }

  renderMessage(message = this._message) {
    const markup = `<div class="message">
            <div>
            <svg>
            <use href="${icons}#icon-smile"></use>
            </svg>
            </div>
            <p>${message}</p>
          </div>`;
    this._clear();
    this._parentEL.insertAdjacentHTML('afterbegin', markup);
  }
}
