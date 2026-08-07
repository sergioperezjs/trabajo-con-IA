/*
====================================================
 SISTEMA DE INVENTARIO
 PRODUCTOS.JS
 Gestión de productos
====================================================
*/


"use strict";



let productos = [];





/*==================================================
        CARGAR PRODUCTOS AL ABRIR
==================================================*/


document.addEventListener(

    "DOMContentLoaded",

    ()=>{


        productos = obtenerProductos();


        mostrarProductos();


        cargarCategorias();


        verificarPermisos();


    }

);







/*==================================================
        MOSTRAR INVENTARIO
==================================================*/


function mostrarProductos(){



    const tabla = document.getElementById(

        "tablaProductos"

    );



    if(!tabla){

        return;

    }



    tabla.innerHTML="";





    productos.forEach(producto=>{



        let estado;



        if(producto.stock <= producto.stockMinimo){


            estado = `

            <span class="badge bg-danger">

            Bajo Stock

            </span>

            `;


        }else{


            estado = `

            <span class="badge bg-success">

            Disponible

            </span>

            `;


        }







        tabla.innerHTML += `


        <tr>


        <td>

        ${producto.id}

        </td>




        <td>

        ${producto.nombre}

        </td>




        <td>

        ${producto.categoria}

        </td>




        <td>

        $ ${producto.precio}

        </td>




        <td>

        ${producto.stock}

        </td>




        <td>

        ${estado}

        </td>




        <td>


        <button

        class="btn btn-warning btn-sm"

        onclick="editarProducto(${producto.id})">


        <i class="fa-solid fa-pen"></i>


        </button>




        <button

        class="btn btn-danger btn-sm btnEliminar"

        onclick="eliminarProducto(${producto.id})">


        <i class="fa-solid fa-trash"></i>


        </button>



        </td>



        </tr>


        `;



    });




}









/*==================================================
        CARGAR CATEGORÍAS
==================================================*/


function cargarCategorias(){



    const select = document.getElementById(

        "categoriaProducto"

    );



    if(!select){

        return;

    }



    const categorias = obtenerCategorias();





    categorias.forEach(categoria=>{


        select.innerHTML += `


        <option value="${categoria.nombre}">

        ${categoria.nombre}

        </option>


        `;


    });



}








/*==================================================
        CONTROL DE PERMISOS
==================================================*/


function verificarPermisos(){



    const usuario = obtenerSesion();




    if(!usuario){

        window.location.href="index.html";

        return;

    }






    if(usuario.rol === "Empleado"){



        const botonesEliminar = document.querySelectorAll(

            ".btnEliminar"

        );



        botonesEliminar.forEach(btn=>{


            btn.style.display="none";


        });



        document.getElementById(

            "btnNuevoProducto"

        ).style.display="none";


    }



}
/*==================================================
        ABRIR MODAL NUEVO PRODUCTO
==================================================*/


const btnNuevoProducto = document.getElementById(

    "btnNuevoProducto"

);



if(btnNuevoProducto){


    btnNuevoProducto.addEventListener(

        "click",

        ()=>{


            limpiarFormulario();



            const modal = new bootstrap.Modal(

                document.getElementById("modalProducto")

            );


            modal.show();


        }

    );


}







/*==================================================
        GUARDAR PRODUCTO
==================================================*/


const guardarBtn = document.getElementById(

    "guardarProducto"

);



if(guardarBtn){


    guardarBtn.addEventListener(

        "click",

        guardarProducto

    );


}





function guardarProducto(){



    const id = document.getElementById(

        "idProducto"

    ).value;





    const nombre = document.getElementById(

        "nombreProducto"

    ).value.trim();





    const categoria = document.getElementById(

        "categoriaProducto"

    ).value;





    const precio = Number(

        document.getElementById(

            "precioProducto"

        ).value

    );





    const stock = Number(

        document.getElementById(

            "stockProducto"

        ).value

    );





    const stockMinimo = Number(

        document.getElementById(

            "stockMinimo"

        ).value

    );







    if(

        nombre === "" ||

        categoria === "" ||

        precio <=0 ||

        stock <0

    ){



        Swal.fire({

            icon:"warning",

            title:"Datos incompletos",

            text:"Complete todos los campos"

        });


        return;

    }








    let lista = obtenerProductos();








    // EDITAR PRODUCTO


    if(id !== ""){



        lista = lista.map(producto=>{


            if(producto.id == id){



                producto.nombre = nombre;


                producto.categoria = categoria;


                producto.precio = precio;


                producto.stock = stock;


                producto.stockMinimo = stockMinimo;



            }



            return producto;


        });



    }






    // CREAR PRODUCTO


    else{



        const nuevoProducto = {


            id: generarId(lista),


            nombre:nombre,


            categoria:categoria,


            precio:precio,


            stock:stock,


            stockMinimo:stockMinimo


        };




        lista.push(nuevoProducto);



    }






    guardarProductos(lista);




    productos = obtenerProductos();



    mostrarProductos();




    Swal.fire({

        icon:"success",

        title:"Guardado correctamente",

        timer:1200,

        showConfirmButton:false

    });




    limpiarFormulario();



    bootstrap.Modal

    .getInstance(

        document.getElementById("modalProducto")

    )

    .hide();



}







/*==================================================
        EDITAR PRODUCTO
==================================================*/


function editarProducto(id){



    const producto = productos.find(

        p=>p.id===id

    );



    if(!producto){

        return;

    }






    document.getElementById(

        "idProducto"

    ).value = producto.id;





    document.getElementById(

        "nombreProducto"

    ).value = producto.nombre;





    document.getElementById(

        "categoriaProducto"

    ).value = producto.categoria;





    document.getElementById(

        "precioProducto"

    ).value = producto.precio;





    document.getElementById(

        "stockProducto"

    ).value = producto.stock;





    document.getElementById(

        "stockMinimo"

    ).value = producto.stockMinimo;







    const modal = new bootstrap.Modal(

        document.getElementById("modalProducto")

    );



    modal.show();


}







/*==================================================
        LIMPIAR FORMULARIO
==================================================*/


function limpiarFormulario(){



    document.getElementById(

        "formProducto"

    ).reset();



    document.getElementById(

        "idProducto"

    ).value="";


}
/*==================================================
        ELIMINAR PRODUCTO
        SOLO ADMINISTRADOR
==================================================*/


function eliminarProducto(id){



    const usuario = obtenerSesion();



    if(!usuario || usuario.rol !== "Administrador"){



        Swal.fire({

            icon:"error",

            title:"Acceso denegado",

            text:"No tienes permiso para eliminar productos."

        });



        return;


    }







    Swal.fire({


        title:"¿Eliminar producto?",


        text:"Esta acción no se puede deshacer",


        icon:"warning",


        showCancelButton:true,


        confirmButtonText:"Sí, eliminar",


        cancelButtonText:"Cancelar"



    }).then(resultado=>{



        if(resultado.isConfirmed){



            let lista = obtenerProductos();




            lista = lista.filter(

                producto => producto.id !== id

            );




            guardarProductos(lista);




            productos = obtenerProductos();



            mostrarProductos();





            Swal.fire({

                icon:"success",

                title:"Producto eliminado",

                timer:1200,

                showConfirmButton:false

            });



        }



    });



}







/*==================================================
        BUSCAR PRODUCTOS
==================================================*/


const buscarProducto = document.getElementById(

    "buscarProducto"

);



if(buscarProducto){



    buscarProducto.addEventListener(

        "keyup",

        ()=>{



            const texto = buscarProducto.value.toLowerCase();




            const filtrados = productos.filter(producto=>



                producto.nombre

                .toLowerCase()

                .includes(texto)



            );





            mostrarProductosBusqueda(filtrados);



        }



    );



}







function mostrarProductosBusqueda(lista){



    const tabla = document.getElementById(

        "tablaProductos"

    );



    tabla.innerHTML="";





    lista.forEach(producto=>{



        tabla.innerHTML += `


        <tr>


        <td>

        ${producto.id}

        </td>



        <td>

        ${producto.nombre}

        </td>



        <td>

        ${producto.categoria}

        </td>



        <td>

        $ ${producto.precio}

        </td>



        <td>

        ${producto.stock}

        </td>



        <td>


        ${
            producto.stock <= producto.stockMinimo

            ?

            '<span class="badge bg-danger">Bajo Stock</span>'

            :

            '<span class="badge bg-success">Disponible</span>'

        }


        </td>




        <td>



        <button

        class="btn btn-warning btn-sm"

        onclick="editarProducto(${producto.id})">


        <i class="fa-solid fa-pen"></i>


        </button>





        <button

        class="btn btn-danger btn-sm"

        onclick="eliminarProducto(${producto.id})">


        <i class="fa-solid fa-trash"></i>


        </button>



        </td>



        </tr>


        `;



    });



}