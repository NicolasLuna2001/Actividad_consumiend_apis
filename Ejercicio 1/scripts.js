function mostrarPersonaje(nombre, imagen, estado){

    const contenedorPosts = document.querySelector('#post')

    const listarObjetos = document.createElement('ul')

    const items = document.createElement('li')

    const foto = document.createElement('img')

    // texto
    items.textContent = `${nombre} - ${estado}`

    // imagen
    foto.src = imagen

    // agregar elementos
    listarObjetos.appendChild(items)

    listarObjetos.appendChild(foto)

    contenedorPosts.appendChild(listarObjetos)
}


fetch('https://rickandmortyapi.com/api/character/1')

.then(response => response.json())

.then(datos => {

    mostrarPersonaje(
        datos.name,
        datos.image,
        datos.status
    )

})

.catch(error => console.log(error))


const boton = document.querySelector('#btnPersonaje')

boton.addEventListener('click', mostrarPersonaje)