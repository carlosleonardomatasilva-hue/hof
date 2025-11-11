let items = [
    {nombre: 'Mouse', precio: 180},
    {nombre: 'Teclado', precio: 210},
    {nombre: 'Bocina BT', precio: 850},
    {nombre: 'Audifonos BT', precio: 1500},
    {nombre: 'Mochila', precio: 990}
]

let item = null

for (let i = 0; i < items.length; i++) {
    if(items[i].nombre === 'Audifonos BT'){
        item = items[i]
        break
    }
}

console.log('Item: ', item);

let item2 = items.find(x => x.nombre === 'Audifonos BT')

console.log('Find: ', item2);
