import View from './view';
import PreviewView from './previewView';

class RselutsView extends View {
  _parentEL = document.querySelector('.results');

  _errorMassage = 'Could not find this item please! try agin 😥';

  _generateMarkup() {
    return this._data
      .map(reuslts => PreviewView.render(reuslts, false))
      .join('');
  }
}
export default new RselutsView();
