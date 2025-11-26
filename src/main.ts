import './style.css';

document.querySelector('#drop_area')?.addEventListener('dragover', e => {
  e.preventDefault();
});

const dropArea = document.querySelector<HTMLElement>('#drop_area');

dropArea?.addEventListener<'drop'>('drop',(e) => {
  e.preventDefault();

  if (e.dataTransfer?.files) {
    for(const file of e.dataTransfer.files) {
      console.log(file);
    }
  }
});