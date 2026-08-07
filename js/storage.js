/*
====================================================
 SISTEMA DE INVENTARIO
 STORAGE.JS
 Base de datos con LocalStorage
====================================================
*/


"use strict";



/*==================================================
                USUARIOS DEL SISTEMA
==================================================*/


const usuariosIniciales = [

    {
        id:1,
        nombre:"Administrador",
        usuario:"admin",
        password:"123456",
        rol:"Administrador"
    },


    {
        id:2,
        nombre:"Empleado",
        usuario:"empleado",
        password:"123456",
        rol:"Empleado"
    }

];







/*==================================================
                INICIALIZAR SISTEMA
==================================================*/


function iniciarBaseDatos(){



    if(!localStorage.getItem("usuarios")){


        localStorage.setItem(

            "usuarios",

            JSON.stringify(usuariosIniciales)

        );


    }





    if(!localStorage.getItem("productos")){


        localStorage.setItem(

            "productos",

            JSON.stringify([])

        );


    }





    if(!localStorage.getItem("categorias")){


        localStorage.setItem(

            "categorias",

            JSON.stringify([])

        );


    }





    if(!localStorage.getItem("movimientos")){


        localStorage.setItem(

            "movimientos",

            JSON.stringify([])

        );


    }


}





// Ejecutar al cargar

iniciarBaseDatos();







/*==================================================
                USUARIOS
==================================================*/


function obtenerUsuarios(){


    return JSON.parse(

        localStorage.getItem("usuarios")

    ) || [];


}






function validarUsuario(usuario,password){


    const usuarios = obtenerUsuarios();



    return usuarios.find(

        user =>

        user.usuario === usuario &&

        user.password === password

    );


}








/*==================================================
                PRODUCTOS
==================================================*/


function obtenerProductos(){


    return JSON.parse(

        localStorage.getItem("productos")

    ) || [];


}




function guardarProductos(productos){


    localStorage.setItem(

        "productos",

        JSON.stringify(productos)

    );


}








/*==================================================
                CATEGORIAS
==================================================*/


function obtenerCategorias(){


    return JSON.parse(

        localStorage.getItem("categorias")

    ) || [];


}





function guardarCategorias(categorias){


    localStorage.setItem(

        "categorias",

        JSON.stringify(categorias)

    );


}








/*==================================================
                MOVIMIENTOS
==================================================*/


function obtenerMovimientos(){


    return JSON.parse(

        localStorage.getItem("movimientos")

    ) || [];


}





function guardarMovimientos(movimientos){


    localStorage.setItem(

        "movimientos",

        JSON.stringify(movimientos)

    );


}







/*==================================================
                GENERAR ID
==================================================*/


function generarId(array){


    if(array.length === 0){


        return 1;


    }



    return Math.max(

        ...array.map(item=>item.id)

    ) + 1;


}







/*==================================================
                SESION ACTUAL
==================================================*/


function guardarSesion(usuario){


    localStorage.setItem(

        "usuarioActivo",

        JSON.stringify(usuario)

    );


}





function obtenerSesion(){


    return JSON.parse(

        localStorage.getItem("usuarioActivo")

    );


}




function cerrarSesionStorage(){


    localStorage.removeItem(

        "usuarioActivo"

    );


}