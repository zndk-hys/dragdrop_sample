import './style.css';

console.log(document.querySelector('#drop_area'));

document.querySelector('#drop_area')?.addEventListener('dragover', e => {
  e.preventDefault();
  console.log('Drag over.');
});

document.querySelector('#drop_area')?.addEventListener('drop', e => {
  e.preventDefault();
  console.log('Dropped.');
});