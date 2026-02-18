import View from './view';
import PreviewView from './previewView';

class BookmarkView extends View {
  _parentEL = document.querySelector('.bookmarks__list');

  _errorMassage = 'No bookmarks yet, add some 🙂';

  addHandlerRender(handler) {
    window.addEventListener('load', handler);
  }

  _generateMarkup() {
    return this._data
      .map(bookmark => PreviewView.render(bookmark, false))
      .join('');
  }
}
export default new BookmarkView();
