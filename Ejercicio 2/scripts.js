function mostrarDatos(nombre, email, telofono){

    const contenedorPosts = document.querySelector('#post')

    const listarObjetos = document.createElement('ul')

    const items = document.createElement('li')


    // texto
    items.textContent = `${nombre} / ${email} / ${telofono}`


    // agregar elementos
    listarObjetos.appendChild(items)


    contenedorPosts.appendChild(listarObjetos)
}


fetch('https://jsonplaceholder.typicode.com/users/1')

.then(response => response.json())

.then(datos => {

    mostrarDatos(
        datos.name,
        datos.email,
        datos.phone
    )

})

.catch(error => console.log(error))


const boton = document.querySelector('#btnDatos')

boton.addEventListener('click', mostrarDatos)