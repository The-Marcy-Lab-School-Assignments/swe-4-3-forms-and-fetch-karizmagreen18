import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js';
import { renderPokemon, renderError, renderSuccess } from './dom-helpers.js';

const getAndRenderPokemon = async () => {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderError(error.message);
    renderSuccess(''); // clear any old success message
  } else {
    renderPokemon(data);
    renderSuccess(`${data.name} was discovered!`);
    renderError(''); // clear any old error
  }
};

// Run once when the page loads
getAndRenderPokemon();

// Run again on button click
document
  .querySelector('#discover-button')
  .addEventListener('click', getAndRenderPokemon);

// Form Submit Handler (main.js)
document
  .querySelector('#catch-form')
  .addEventListener('submit', async (event) => {
    // ALWAYS the first line in a form handler
    event.preventDefault();

    // Pull values out of the form
    const form = event.target;

    const formValues = {
      name: form.elements.name.value,
      types: form.elements.types.value,
      isFavorite: form.elements.isFavorite.checked, // boolean!
    };

    const { data, error } = await postDiscoveredPokemon(formValues);

    if (error) {
      renderError('Error: unable to capture Pokémon. Please try again later');
      renderSuccess('');
    } else {
      renderSuccess(`${formValues.name} has been captured!`);
      renderError('');
      form.reset(); // clear the form
    }
  });
