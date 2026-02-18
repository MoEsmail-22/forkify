//confiraction
import { MODAL_CLOSE_SEC } from './config.js';
//Model
import * as model from './model.js';
// recipe view
import recipeView from './views/ricepeView.js';
// search view
import searchView from './views/searchView.js';
// searhc resutls view
import resultsView from './views/resultsView.js';
// Pagination view
import paginationview from './views/Paginationview.js';
// Bookmark view
import BookmarkView from './views/bookmarkView.js';
// Adding revipe view
import AddRecipeView from './views/addReipeView.js';
//////////////////////////////////////////
import 'core-js';
import 'regenerator-runtime/runtime';
///////////////////////////////////////////////

// if (module.hot) {
//   module.hot.accept();
// }
// https://forkify-api.herokuapp.com/v2
/* https://forkify-api.jonas.io/

key:42586eaa-43a1-44bb-9ae2-f25b8febb73b
45a6d6ee-bf0b-456d-a301-575e22df341b


*/
///////////////////////////////////////

async function controlRecipes() {
  try {
    const id = window.location.hash.slice(1);
    if (!id) return;
    recipeView.renderSpinner();
    //result view slecting serach result
    resultsView.update(model.getsearchReusltPage());
    //
    BookmarkView.update(model.state.bookmark);
    //loadRecipe
    await model.loadRecipe(id);
    // rendering recipe
    recipeView.render(model.state.recipe);
  } catch (err) {
    recipeView.renderError();
    console.error(err);
  }
}

async function rederSearchResult() {
  try {
    const query = searchView.getQuery();
    if (!query) return;
    await model.loadSearchResult(query);
    //resultView
    resultsView.renderSpinner();
    resultsView.render(model.getsearchReusltPage(1));
    //render pageination
    paginationview.render(model.state.search);
  } catch (err) {
    resultsView.renderError();
  }
}
rederSearchResult();

function controlPageination(gotoPage) {
  resultsView.render(model.getsearchReusltPage(gotoPage));
  paginationview.render(model.state.search);
}

function controlServings(newServings) {
  //update receipe servings
  model.updateServings(newServings);
  //update the recipe view
  recipeView.update(model.state.recipe);
}

function contorlAddBoolmark() {
  if (!model.state.recipe.bookmark) model.addBookmark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
  //update reipe
  recipeView.update(model.state.recipe);
  //reder bookmars
  BookmarkView.render(model.state.bookmark);
}

function controlBookmarks() {
  BookmarkView.render(model.state.bookmark);
}

async function controlAddRecipe(newRecpe) {
  try {
    AddRecipeView.renderSpinner();
    await model.uploadRecipe(newRecpe);
    //rendre the recipe
    recipeView.render(model.state.recipe);
    AddRecipeView.renderMessage();
    setTimeout(function () {
      AddRecipeView.toggleWindo();
    }, MODAL_CLOSE_SEC);

    BookmarkView.render(model.state.bookmark);
    //cahnge id in url
    window.history.pushState(null, '', `#${model.state.recipe.id}`);
  } catch (err) {
    console.error(err + '\\\\\\\\\\\\**********////////');
    AddRecipeView.renderError(err.message);
  }
}

function init() {
  BookmarkView.addHandlerRender(controlBookmarks);
  recipeView.addHandlerRendr(controlRecipes);
  recipeView.addHandlerUpdateSevigns(controlServings);
  recipeView.addHandlerBookmark(contorlAddBoolmark);
  searchView.addHandlerSearch(rederSearchResult);
  paginationview.addHandlerClick(controlPageination);
  AddRecipeView.addHandlerUpload(controlAddRecipe);
}

init();
