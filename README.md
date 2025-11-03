# Solución Práctica VIII - Ex Aula 

**Andrea Álvarez** - 00073824

## Preguntas de Guía

1. *¿Cuál es la diferencia entre autenticación y autorizacion?*

La autenticación es el proceso en el que se verifica si el usuario es válido o correcto, por otro lado, la autorización es el proceso posterior a autenticar a un usuario, es el proceso en el que se determina qué puede hacer un usuario después de tener una identidad confirmada. 
La autenticación es determinar quién eres y la autorización es  
decidir qué puedes hacer después de la autenticación.

2. *¿Cuál es la función del token JWT en la guía?*

Los JSON Web Tokens sirvieron para autenticar, autorizar e intercambiar datos entre un cliente y el servidor. En nuestro caso como fue de forma local, estos facilitaron el intercambio de información al no necesitar que consultar una base de datos en cada solicitud. El token que obtuvimos, contiene datos del usuario y nos permite transmitr información de forma segura. En sintesis, su finalidad en este ejercicio y en la práctica es verificar la identidad del usuario y sus permisos, permitiéndole acceder a recursos protegidos de forma eficiente. 
