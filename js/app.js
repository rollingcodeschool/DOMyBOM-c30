function cambiarTexto(){
    console.log(`desde la funcion cambiartexto`)
    // const parrafos = document.querySelectorAll('p')
    //  const parrafo = document.querySelector('p');
    //  const parrafo = document.querySelector('.fs-5');
    //  const parrafo = document.querySelector('#parrafo');
    // const parrafo = document.getElementsByTagName('p');
    const parrafo = document.getElementById('parrafo');
    console.log(parrafo)
    //modificar el objeto
    parrafo.textContent = 'Modificamos el mundo 🎄'
    // parrafo.innerHTML = 'Modificamos el <b>mundo</b> 🎄'
    parrafo.classList.add('text-info')
    // parrafo.className = 'fs-5 mb-0 text-info'
}