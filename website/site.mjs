import {foods, initialEntries, addFood, summarize} from './demo-model.mjs';

const form = document.querySelector('#food-form');
const select = document.querySelector('#food');
const portion = document.querySelector('#portion');
const entryList = document.querySelector('#entries');
const totalsList = document.querySelector('#insights');
const status = document.querySelector('#demo-feedback');
const viewButtons = [...document.querySelectorAll('[data-panel]')];
const format = new Intl.NumberFormat(undefined, {maximumFractionDigits:1});
let entries = initialEntries;

for (const [id, food] of Object.entries(foods)) select.add(new Option(food.name,id));

function text(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function render() {
  entryList.replaceChildren(...entries.map(entry => {
    const li = document.createElement('li');
    li.append(text('span',entry.name),text('span',format.format(entry.grams)+' g','amount'),
      text('span',format.format(Math.round(entry.energy))+' kcal','energy'));
    return li;
  }));
  const totals = summarize(entries);
  totalsList.replaceChildren(...[
    ['Calories',totals.energy,'kcal'],['Protein',totals.protein,'g'],
    ['Carbs',totals.carbs,'g'],['Fat',totals.fat,'g']
  ].map(([label,value,unit]) => {
    const group = document.createElement('div');
    group.append(text('dt',label),text('dd',format.format(value)+' '+unit));
    return group;
  }));
}

function showPanel(name) {
  for (const button of viewButtons) {
    const selected = button.dataset.panel === name;
    button.setAttribute('aria-pressed',String(selected));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
  }
}
for (const button of viewButtons) button.addEventListener('click',() => showPanel(button.dataset.panel));

form.addEventListener('submit',event => {
  event.preventDefault();
  try {
    entries = addFood(entries,select.value,portion.valueAsNumber);
    render();
    const entry = entries.at(-1);
    status.textContent = 'Added '+format.format(entry.grams)+' g of '+entry.name+'.';
  } catch (error) {
    status.textContent = error.message;
  }
});

document.querySelector('#reset').addEventListener('click', () => {
  entries = initialEntries;
  form.reset();
  render();
  showPanel('log');
  status.textContent = 'Demo reset.';
});
render();
