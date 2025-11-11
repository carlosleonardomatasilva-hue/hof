let items = [
    {nombre: 'Mouse', precio: 180},
    {nombre: 'Teclado', precio: 210},
    {nombre: 'Bocina BT', precio: 850},
    {nombre: 'Audifonos BT', precio: 1500},
    {nombre: 'Mochila', precio: 990}
]

let existe = true

for (let i = 0; i  <  items.length; i++) {
    if(items[i].precio < 500){
        existe = false
        break
    }
}

console.log('Todos cuestan >= 500: ', existe);

let existe2 = items.every(x => x.precio >= 500)

console.log('Every: ', existe2);

