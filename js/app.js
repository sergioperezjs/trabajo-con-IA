/*
====================================================
 SISTEMA DE INVENTARIO
 APP.JS
 Control del Dashboard y permisos
====================================================
*/


"use strict";





/*==================================================
        VERIFICAR SESIÓN ACTIVA
==================================================*/


const usuarioActivo = obtenerSesion();



if(!usuarioActivo){


    window.location.href = "index.html";


}







/*==================================================
        CARGAR DATOS DEL USUARIO
==================================================*/


const nombreUsuario = document.getElementById(

    "nombreUsuario"

);



if(nombreUsuario){


    nombreUsuario.textContent =

    usuarioActivo.nombre + 
    " (" + 
    usuarioActivo.rol +
    ")";


}








/*==================================================
        CONTROL DE ROLES
==================================================*/


function validarRol(){



    const menuCategorias = document.getElementById(

        "menuCategorias"

    );



    if(usuarioActivo.rol === "Empleado"){



        if(menuCategorias){


            menuCategorias.style.display="none";


        }


    }



}







validarRol();








/*==================================================
        CERRAR SESIÓN
==================================================*/


const btnCerrar = document.getElementById(

    "btnCerrar"

);




if(btnCerrar){



    btnCerrar.addEventListener(

        "click",

        ()=>{


            Swal.fire({


                title:"¿Cerrar sesión?",


                text:"La sesión será finalizada",


                icon:"warning",


                showCancelButton:true,


                confirmButtonText:"Sí, salir",


                cancelButtonText:"Cancelar"



            }).then(resultado=>{



                if(resultado.isConfirmed){



                    cerrarSesionStorage();



                    window.location.href="index.html";


                }



            });



        }


    );



}








/*==================================================
        ESTADÍSTICAS DASHBOARD
==================================================*/


function cargarEstadisticas(){



    const productos = obtenerProductos();


    const movimientos = obtenerMovimientos();





    const totalProductos = document.getElementById(

        "totalProductos"

    );



    const totalMovimientos = document.getElementById(

        "totalMovimientos"

    );



    const stockBajo = document.getElementById(

        "stockBajo"

    );







    if(totalProductos){


        totalProductos.textContent = productos.length;


    }







    if(totalMovimientos){


        totalMovimientos.textContent = movimientos.length;


    }







    if(stockBajo){



        const bajos = productos.filter(producto=>


            producto.stock <= producto.stockMinimo


        ).length;



        stockBajo.textContent = bajos;


    }



}







cargarEstadisticas();