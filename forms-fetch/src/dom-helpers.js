// Grab an existing element
const list = document.querySelector('#discovered-list');

// Create a new element
const li = document.createElement('li');

// Set text content
li.textContent = 'Bulbasaur';

// Or build up children
const img = document.createElement('img');
img.src = 'https://...sprite-url...';
li.appendChild(img);

// Add the li to the page
list.appendChild(li);

export const renderPokemon = (pokemonObj) => {
  const list = document.querySelector('#discovered-list');
  const li = document.createElement('li');
  const name = document.createElement('p');
  const types = document.createElement('p');
const img = document.createElement('img');

name.textContent = pokemonObj.name;
types.textContent = pokemonObj.types;
img.src = pokemonObj.sprite;

li.appendChild(name);
li.appendChild(types);
li.appendChild(img);

list.appendChild(li);
};

export const renderError = (msg) => {
  document.querySelector('#error').textContent = msg;
};
export const renderSuccess = (msg) => {
  document.querySelector('#success').textContent = msg;
};