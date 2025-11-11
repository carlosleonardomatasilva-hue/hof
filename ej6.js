let items = [
    {nombre: 'Mouse', precio: 180},
    {nombre: 'Teclado', precio: 210},
    {nombre: 'Bocina BT', precio: 850},
    {nombre: 'Audifonos BT', precio: 1500},
    {nombre: 'Mochila', precio: 990}
]

for (let i = 0; i < items.length; i++) {
    console.log(items[i].nombre.toUpperCase(),'$',items[i].precio*1.16);
}

items.forEach(x => console.log('forEach',x.nombre.toUpperCase(),'$',x.precio*1.16))

