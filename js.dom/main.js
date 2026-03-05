let paragrafi = document.querySelectorAll('p');
let btnColor = document.querySelector('#btnColor');
let btnGrassetto = document.querySelector('#btnGrassetto');
let btnTransparent = document.querySelector('#btnTransparent');

btnColor.addEventListener('click', () => {
    paragrafi.forEach(paragrafo => {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        paragrafo.style.color = `rgb(${r}, ${g}, ${b})`;
    });

});

btnGrassetto.addEventListener('click', () => {
    paragrafi.forEach(paragrafo => {
        paragrafo.style.fontWeight = 'bold';
    });
});

btnTransparent.addEventListener('click', () => {
    paragrafi.forEach(paragrafo => {
        if (paragrafo.style.display == 'block'){
            paragrafo.style.display = 'none';
        }else{
            paragrafo.style.display = 'block';
        }
    });
})
