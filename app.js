
const INVENTARIO = [
    { codigo: "P01", nombre: "Arroz 1kg", precio: 1200, existencia: 50 },
    { codigo: "P02", nombre: "Frijoles Negros 1kg", precio: 1400, existencia: 40 },
    { codigo: "P03", nombre: "Azúcar 1kg", precio: 1000, existencia: 30 },
    { codigo: "P04", nombre: "Aceite de Girasol 1L", precio: 2500, existencia: 15 },
    { codigo: "P05", nombre: "Café Molido 500g", precio: 3200, existencia: 25 },
    { codigo: "P06", nombre: "Leche Entera 1L", precio: 950, existencia: 60 },
    { codigo: "P07", nombre: "Pan Cuadrado", precio: 1500, existencia: 20 },
    { codigo: "P08", nombre: "Huevos (12 unidades)", precio: 1800, existencia: 35 },
    { codigo: "P09", nombre: "Queso Turrialba 500g", precio: 2800, existencia: 18 },
    { codigo: "P10", nombre: "Mantequilla 250g", precio: 1200, existencia: 22 },
    { codigo: "P11", nombre: "Atún en conserva", precio: 1100, existencia: 45 },
    { codigo: "P12", nombre: "Pasta Espagueti 250g", precio: 600, existencia: 50 },
    { codigo: "P13", nombre: "Salsa de Tomate", precio: 900, existencia: 30 },
    { codigo: "P14", nombre: "Sal Fina 500g", precio: 500, existencia: 15 },
    { codigo: "P15", nombre: "Harina de Trigo 1kg", precio: 1150, existencia: 25 },
    { codigo: "P16", nombre: "Pechuga de Pollo 1kg", precio: 4200, existencia: 12 },
    { codigo: "P17", nombre: "Carne de Res 1kg", precio: 6500, existencia: 8 },
    { codigo: "P18", nombre: "Chuleta de Cerdo 1kg", precio: 4800, existencia: 10 },
    { codigo: "P19", nombre: "Jamón York 250g", precio: 1900, existencia: 15 },
    { codigo: "P20", nombre: "Salchichón 500g", precio: 2300, existencia: 12 },
    { codigo: "P21", nombre: "Detergente Líquido 1.5L", precio: 4500, existencia: 10 },
    { codigo: "P22", nombre: "Jabón de Baño (3 unid)", precio: 1600, existencia: 30 },
    { codigo: "P23", nombre: "Champú 400ml", precio: 2900, existencia: 15 },
    { codigo: "P24", nombre: "Desodorante 150ml", precio: 2400, existencia: 20 },
    { codigo: "P25", nombre: "Crema Dental 100ml", precio: 1300, existencia: 25 },
    { codigo: "P26", nombre: "Papel Higiénico (4 rollos)", precio: 1500, existencia: 40 },
    { codigo: "P27", nombre: "Servilletas (100 unid)", precio: 800, existencia: 50 },
    { codigo: "P28", nombre: "Lavaplatos Líquido", precio: 1200, existencia: 18 },
    { codigo: "P29", nombre: "Desinfectante Multiusos", precio: 1450, existencia: 20 },
    { codigo: "P30", nombre: "Cloro 1L", precio: 950, existencia: 25 },
    { codigo: "P31", nombre: "Refresco de Cola 2L", precio: 1600, existencia: 35 },
    { codigo: "P32", nombre: "Jugo de Naranja 1L", precio: 1350, existencia: 30 },
    { codigo: "P33", nombre: "Agua Embotellada 1.5L", precio: 750, existencia: 50 },
    { codigo: "P34", nombre: "Cerveza Nacional (Lata)", precio: 1100, existencia: 48 },
    { codigo: "P35", nombre: "Galletas de Chocolate", precio: 900, existencia: 40 },
    { codigo: "P36", nombre: "Papas Tostadas Familiares", precio: 1750, existencia: 25 },
    { codigo: "P37", nombre: "Chocolates Surtidos", precio: 2500, existencia: 30 },
    { codigo: "P38", nombre: "Helado de Vainilla 1L", precio: 3400, existencia: 12 },
    { codigo: "P39", nombre: "Manzanas Rojas (1kg)", precio: 2200, existencia: 15 },
    { codigo: "P40", nombre: "Bananos (1kg)", precio: 800, existencia: 100 },
    { codigo: "P41", nombre: "Papas Blancas (1kg)", precio: 1400, existencia: 60 },
    { codigo: "P42", nombre: "Cebolla Amarilla (1kg)", precio: 1300, existencia: 45 },
    { codigo: "P43", nombre: "Tomate de Mesa (1kg)", precio: 1650, existencia: 40 },
    { codigo: "P44", nombre: "Zanahoria (1kg)", precio: 900, existencia: 35 },
    { codigo: "P45", nombre: "Limón Ácido (1kg)", precio: 1200, existencia: 80 },
    { codigo: "P46", nombre: "Aguacate Hass (1kg)", precio: 3900, existencia: 20 },
    { codigo: "P47", nombre: "Yogur Griego 500g", precio: 2100, existencia: 15 },
    { codigo: "P48", nombre: "Cereal de Maíz 300g", precio: 2250, existencia: 20 },
    { codigo: "P49", nombre: "Mayonesa 400g", precio: 1700, existencia: 22 },
    { codigo: "P50", nombre: "Ketchup 400g", precio: 1300, existencia: 25 }
];


const factura=[];

const form=document.getElementById("product-form");
const codigoInput=document.getElementById("product-code");
const cantidadInput=document.getElementById("product-quantity");

const tbody=document.getElementById("invoice-body");
const filaVacia=document.getElementById("empty-message-row");

const subtotalSpan=document.getElementById("summary-subtotal");
const ivaSpan=document.getElementById("summary-iva");
const descuentoSpan=document.getElementById("summary-discount");
const totalSpan=document.getElementById("summary-total");

form.addEventListener("submit",agregarProducto);

function agregarProducto(e){

e.preventDefault();

let codigo=codigoInput.value.trim().toUpperCase();
let cantidad=cantidadInput.value.trim();

if(codigo==""||cantidad==""){
alert("Complete todos los campos");
return;
}

cantidad=Number(cantidad);

if(!Number.isInteger(cantidad)||cantidad<=0){
alert("Cantidad inválida");
return;
}

const producto=INVENTARIO.find(function(p){
return p.codigo==codigo;
});

if(!producto){
alert("Producto no existe");
return;
}

if(cantidad>producto.existencia){
alert("No hay suficiente ");
return;
}

const existe=factura.find(function(p){
return p.codigo==codigo;
});

if(existe){

if(existe.cantidad+cantidad>producto.existencia){
alert("No hay suficiente ");
return;
}

existe.cantidad+=cantidad;
existe.total=existe.cantidad*existe.precio;

}else{

factura.push({

codigo:producto.codigo,
nombre:producto.nombre,
precio:producto.precio,
cantidad:cantidad,
total:producto.precio*cantidad

});

}

renderTabla();

actualizarTotales();

form.reset();

codigoInput.focus();

}

function renderTabla(){

tbody.innerHTML="";

if(factura.length==0){

tbody.appendChild(filaVacia);

return;

}

for(let i=0;i<factura.length;i++){

const item=factura[i];

const tr=document.createElement("tr");

tr.innerHTML=
"<td>"+item.nombre+"</td>"+
"<td class='text-right'>"+formatoMoneda(item.precio)+"</td>"+
"<td class='text-center'>"+item.cantidad+"</td>"+
"<td class='text-right'>"+formatoMoneda(item.total)+"</td>"+
"<td class='text-center'><button class='btn-delete'>Eliminar</button></td>";

(function(indice){

tr.querySelector("button").addEventListener("click",function(){

eliminarProducto(indice);

});

})(i);

tbody.appendChild(tr);

}

}

function eliminarProducto(indice){


}

function actualizarTotales(){

let subtotal=0;

for(let i=0;i<factura.length;i++){

subtotal+=factura[i].total;

}

const iva=subtotal*0.13;

let descuento=0;

if(subtotal>100000){

descuento=subtotal*0.05;

}

const total=subtotal+iva-descuento;

subtotalSpan.textContent=formatoMoneda(subtotal);
ivaSpan.textContent=formatoMoneda(iva);
descuentoSpan.textContent=formatoMoneda(descuento);
totalSpan.textContent=formatoMoneda(total);

}

function formatoMoneda(valor){

return valor.toLocaleString("es-CR",{
style:"currency",
currency:"CRC"
});

}

renderTabla();

actualizarTotales();