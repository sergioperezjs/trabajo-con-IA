/*
====================================================
 SISTEMA DE INVENTARIO
 MOVIMIENTOS.JS
 Entradas y salidas de productos
====================================================
*/


"use strict";



let movimientos = [];

let productosMovimiento = [];







/*==================================================
        CARGAR MOVIMIENTOS
==================================================*/


document.addEventListener(

    "DOMContentLoaded",

    ()=>{


        movimientos = obtenerMovimientos();


        productosMovimiento = obtenerProductos();


        mostrarMovimientos();


        cargarProductosMovimiento();



    }

);









/*==================================================
        MOSTRAR HISTORIAL
==================================================*/


function mostrarMovimientos(){



    const tabla = document.getElementById(

        "tablaMovimientos"

    );



    if(!tabla){

        return;

    }



    tabla.innerHTML="";







    movimientos.forEach(movimiento=>{



        let tipo;



        if(movimiento.tipo === "Entrada"){



            tipo = `

            <span class="badge bg-success">

            Entrada

            </span>

            `;



        }else{



            tipo = `

            <span class="badge bg-danger">

            Salida

            </span>

            `;


        }







        tabla.innerHTML += `



        <tr>



        <td>

        ${movimiento.id}

        </td>




        <td>

        ${movimiento.producto}

        </td>





        <td>

        ${movimiento.cantidad}

        </td>





        <td>

        ${tipo}

        </td>





        <td>

        ${movimiento.fecha}

        </td>





        <td>

        ${movimiento.usuario}

        </td>




        </tr>



        `;



    });



}








/*==================================================
        CARGAR PRODUCTOS EN SELECT
==================================================*/


function cargarProductosMovimiento(){



    const select = document.getElementById(

        "productoMovimiento"

    );



    if(!select){

        return;

    }







    productosMovimiento.forEach(producto=>{



        select.innerHTML += `



        <option value="${producto.id}">


        ${producto.nombre}


        </option>


        `;



    });



}
/*==================================================
        ABRIR MODAL NUEVO MOVIMIENTO
==================================================*/


const btnNuevoMovimiento = document.getElementById(

    "btnNuevoMovimiento"

);



if(btnNuevoMovimiento){


    btnNuevoMovimiento.addEventListener(

        "click",

        ()=>{


            document.getElementById(

                "formMovimiento"

            ).reset();




            const modal = new bootstrap.Modal(

                document.getElementById("modalMovimiento")

            );



            modal.show();



        }

    );


}








/*==================================================
        GUARDAR MOVIMIENTO
==================================================*/


const guardarMovimiento = document.getElementById(

    "guardarMovimiento"

);



if(guardarMovimiento){


    guardarMovimiento.addEventListener(

        "click",

        registrarMovimiento

    );


}







function registrarMovimiento(){



    const productoId = Number(

        document.getElementById(

            "productoMovimiento"

        ).value

    );





    const cantidad = Number(

        document.getElementById(

            "cantidadMovimiento"

        ).value

    );





    const tipo = document.getElementById(

        "tipoMovimiento"

    ).value;







    if(!productoId || cantidad <= 0){



        Swal.fire({

            icon:"warning",

            title:"Datos incorrectos",

            text:"Seleccione producto y cantidad válida."

        });



        return;


    }







    let productos = obtenerProductos();






    const producto = productos.find(

        p=>p.id === productoId

    );








    if(!producto){


        return;


    }







    // CONTROL DE STOCK


    if(tipo === "Entrada"){



        producto.stock += cantidad;



    }else{



        if(producto.stock < cantidad){



            Swal.fire({

                icon:"error",

                title:"Stock insuficiente",

                text:"No hay suficiente producto disponible."

            });



            return;


        }




        producto.stock -= cantidad;


    }







    guardarProductos(productos);







    // CREAR HISTORIAL



    const usuario = obtenerSesion();




    const nuevoMovimiento = {



        id:generarId(obtenerMovimientos()),


        producto:producto.nombre,


        cantidad:cantidad,


        tipo:tipo,


        fecha:new Date().toLocaleDateString(),


        usuario:usuario.nombre



    };







    let listaMovimientos = obtenerMovimientos();




    listaMovimientos.push(nuevoMovimiento);




    guardarMovimientos(listaMovimientos);







    movimientos = obtenerMovimientos();



    productosMovimiento = obtenerProductos();



    mostrarMovimientos();







    Swal.fire({

        icon:"success",

        title:"Movimiento registrado",

        text:"El stock fue actualizado.",

        timer:1500,

        showConfirmButton:false

    });







    bootstrap.Modal

    .getInstance(

        document.getElementById("modalMovimiento")

    )

    .hide();



}