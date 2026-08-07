/*
====================================================
 SISTEMA DE INVENTARIO
 LOGIN.JS
 Validación de acceso por roles
====================================================
*/


"use strict";



const formularioLogin = document.getElementById("formLogin");


const campoUsuario = document.getElementById("usuario");


const campoPassword = document.getElementById("password");







/*==================================================
            VALIDAR LOGIN
==================================================*/


formularioLogin.addEventListener(

    "submit",

    function(e){


        e.preventDefault();



        const usuario = campoUsuario.value.trim();


        const password = campoPassword.value.trim();





        if(usuario === "" || password === ""){


            Swal.fire({

                icon:"warning",

                title:"Campos vacíos",

                text:"Ingrese usuario y contraseña."

            });


            return;


        }







        const usuarioEncontrado = validarUsuario(

            usuario,

            password

        );







        if(usuarioEncontrado){



            guardarSesion(usuarioEncontrado);





            Swal.fire({

                icon:"success",

                title:"Bienvenido",

                text:`Hola ${usuarioEncontrado.nombre}`,

                timer:1500,

                showConfirmButton:false


            });





            setTimeout(()=>{


                window.location.href="dashboard.html";


            },1500);




        }else{



            Swal.fire({

                icon:"error",

                title:"Acceso denegado",

                text:"Usuario o contraseña incorrectos."

            });



            campoPassword.value="";


            campoPassword.focus();


        }



    }

);