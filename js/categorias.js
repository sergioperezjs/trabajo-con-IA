/*
====================================================
 SISTEMA DE INVENTARIO
 CATEGORIAS.JS
 Gestión de categorías
====================================================
*/


"use strict";



let categorias = [];







/*==================================================
        CARGAR CATEGORIAS
==================================================*/


document.addEventListener(

    "DOMContentLoaded",

    ()=>{


        verificarAdministrador();


        categorias = obtenerCategorias();


        mostrarCategorias();


    }

);







/*==================================================
        MOSTRAR CATEGORIAS
==================================================*/


function mostrarCategorias(){



    const tabla = document.getElementById(

        "tablaCategorias"

    );



    if(!tabla){

        return;

    }



    tabla.innerHTML="";






    categorias.forEach(categoria=>{



        tabla.innerHTML += `


        <tr>


        <td>

        ${categoria.id}

        </td>



        <td>

        ${categoria.nombre}

        </td>




        <td>


        <button

        class="btn btn-warning btn-sm"

        onclick="editarCategoria(${categoria.id})">


        <i class="fa-solid fa-pen"></i>


        </button>




        <button

        class="btn btn-danger btn-sm"

        onclick="eliminarCategoria(${categoria.id})">


        <i class="fa-solid fa-trash"></i>


        </button>



        </td>



        </tr>



        `;



    });



}








/*==================================================
        VALIDAR ADMINISTRADOR
==================================================*/


function verificarAdministrador(){



    const usuario = obtenerSesion();





    if(!usuario || usuario.rol !== "Administrador"){



        Swal.fire({

            icon:"error",

            title:"Acceso restringido",

            text:"Solo el administrador puede gestionar categorías."

        });



        setTimeout(()=>{


            window.location.href="dashboard.html";


        },1500);



    }



}
/*==================================================
        NUEVA CATEGORIA
==================================================*/


const btnNuevaCategoria = document.getElementById(

    "btnNuevaCategoria"

);



if(btnNuevaCategoria){


    btnNuevaCategoria.addEventListener(

        "click",

        ()=>{


            limpiarCategoria();



            const modal = new bootstrap.Modal(

                document.getElementById("modalCategoria")

            );


            modal.show();


        }

    );


}








/*==================================================
        GUARDAR CATEGORIA
==================================================*/


const btnGuardarCategoria = document.getElementById(

    "guardarCategoria"

);



if(btnGuardarCategoria){


    btnGuardarCategoria.addEventListener(

        "click",

        guardarCategoria

    );


}







function guardarCategoria(){



    const id = document.getElementById(

        "idCategoria"

    ).value;





    const nombre = document.getElementById(

        "nombreCategoria"

    ).value.trim();







    if(nombre === ""){


        Swal.fire({

            icon:"warning",

            title:"Campo vacío",

            text:"Ingrese el nombre de la categoría."

        });


        return;


    }






    let lista = obtenerCategorias();







    // EDITAR


    if(id !== ""){



        lista = lista.map(categoria=>{



            if(categoria.id == id){


                categoria.nombre = nombre;


            }




            return categoria;



        });





    }





    // CREAR


    else{



        const nuevaCategoria = {



            id: generarId(lista),


            nombre:nombre



        };





        lista.push(nuevaCategoria);



    }








    guardarCategorias(lista);



    categorias = obtenerCategorias();



    mostrarCategorias();






    Swal.fire({

        icon:"success",

        title:"Guardado correctamente",

        timer:1200,

        showConfirmButton:false


    });







    limpiarCategoria();




    bootstrap.Modal

    .getInstance(

        document.getElementById("modalCategoria")

    )

    .hide();



}









/*==================================================
        EDITAR CATEGORIA
==================================================*/


function editarCategoria(id){



    const categoria = categorias.find(

        c=>c.id===id

    );



    if(!categoria){

        return;

    }







    document.getElementById(

        "idCategoria"

    ).value = categoria.id;







    document.getElementById(

        "nombreCategoria"

    ).value = categoria.nombre;








    const modal = new bootstrap.Modal(

        document.getElementById("modalCategoria")

    );



    modal.show();



}









/*==================================================
        ELIMINAR CATEGORIA
==================================================*/


function eliminarCategoria(id){



    Swal.fire({


        title:"¿Eliminar categoría?",


        text:"Esta acción no se puede deshacer",


        icon:"warning",


        showCancelButton:true,


        confirmButtonText:"Sí, eliminar",


        cancelButtonText:"Cancelar"



    }).then(resultado=>{



        if(resultado.isConfirmed){



            let lista = obtenerCategorias();





            lista = lista.filter(

                categoria => categoria.id !== id

            );






            guardarCategorias(lista);





            categorias = obtenerCategorias();



            mostrarCategorias();






            Swal.fire({

                icon:"success",

                title:"Categoría eliminada",

                timer:1200,

                showConfirmButton:false

            });



        }



    });



}








/*==================================================
        LIMPIAR FORMULARIO
==================================================*/


function limpiarCategoria(){



    document.getElementById(

        "formCategoria"

    ).reset();





    document.getElementById(

        "idCategoria"

    ).value="";



}