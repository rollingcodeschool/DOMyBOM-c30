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

function ocultarTexto(){
    const div = document.querySelectorAll('div')
    
    if(btnOcultar.textContent.includes('Ocultar')){
        div[23].classList.add('d-none')
        //modificar la estetica del boton
        btnOcultar.innerHTML= '<i class="bi bi-eye"></i> Mostrar'
        btnOcultar.classList.replace('btn-danger','btn-success')
    }else{
        console.log('aqui estoy en el else')
        div[23].classList.remove('d-none')
         //modificar la estetica del boton
        btnOcultar.innerHTML= '<i class="bi bi-eye-slash me-1"></i> Ocultar'
        btnOcultar.classList.replace('btn-success','btn-danger')
    }
    
}

const btnOcultar = document.querySelector('#btnOcultar')
const btnEliminar = document.getElementById('btnEliminar')
//agregar un manejador de eventos
btnOcultar.addEventListener('click', ocultarTexto)
//si llamamos a un function con parametros guardamos la fn dentro de un fn anonima.
// btnOcultar.addEventListener('click', ()=> ocultarTexto('prueba'))

btnEliminar.addEventListener('click', ()=>{
    const divEliminar = document.querySelector('.bg-danger-subtle')

    divEliminar.remove()
    btnEliminar.classList.add('disabled')
})