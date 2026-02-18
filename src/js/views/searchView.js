class SearchView {
  _perantEl = document.querySelector('.search');
  _clearSearch() {
    this._perantEl.querySelector('.search__field').value = '';
  }
  getQuery() {
    const query = this._perantEl.querySelector('.search__field').value;
    this._clearSearch();
    return query;
  }

  addHandlerSearch(event) {
    this._perantEl.addEventListener('submit', function (e) {
      e.preventDefault();
      event();
    });
  }
}
export default new SearchView();
