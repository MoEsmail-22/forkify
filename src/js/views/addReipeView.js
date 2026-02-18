import View from './view';
import icons from 'url:../../img/icons.svg';

class AddRecipeView extends View {
  _message = 'Recipe was successfuly uploaded ';
  _parentEL = document.querySelector('.upload');
  _windo = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');

  _btnOpen = document.querySelector('.nav__btn--add-recipe');
  _btnClose = document.querySelector('.btn--close-modal');

  constructor() {
    super();
    this._addHandlerShowWindo();
    this._addHandlerhideWindo();
  }

  toggleWindo() {
    this._overlay.classList.toggle('hidden');
    this._windo.classList.toggle('hidden');
  }

  _addHandlerShowWindo() {
    this._btnOpen.addEventListener('click', this.toggleWindo.bind(this));
  }

  _addHandlerhideWindo() {
    this._btnClose.addEventListener('click', this.toggleWindo.bind(this));
    this._overlay.addEventListener('click', this.toggleWindo.bind(this));
  }

  addHandlerUpload(handler) {
    this._parentEL.addEventListener('submit', function (e) {
      e.preventDefault();

      const dataArr = [...new FormData(this)];
      //converiting entries to object
      const data = Object.fromEntries(dataArr);
      handler(data);
    });
  }

  _generateMarkup() {}
}

export default new AddRecipeView();
