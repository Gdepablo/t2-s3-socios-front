# Guía para el uso de docker compose
Este es un mini tutorial para poder levantar todo el proyecto a través de docker compose. Tanto el back-end, front-end y la base de datos.

Como requisitos previos vamos a necesitar tener instalado alguna distribución de GNU/Linux en una maquina virtual. Esta guiá esta hecha sobre VirtualBox como VM y Linux Mint como distro base, *se recomienda seguir este mismo camino*. 

Puedes descargar la última ISO de Linux Mint a través de este [enlace](https://mint.zero.com.ar/mintcd/stable/21.2/linuxmint-21.2-cinnamon-64bit.iso). Luego, puedes seguir [este](https://www.youtube.com/watch?v=a4f9nIHctZQ) tutorial o cualquier otro para poder instalar LM en VirtualBox.

> *Nota: ten en cuenta que esta guía sigue el proceso de instalación de Linux a través de VirtualBox en lugar de WSL (Windows Subsystem for Linux), ya que WSL puede presentar ciertas dificultades que esta guía no puede cubrir en detalle. Si prefieres usar WSL, considera los potenciales problemas y busca recursos específicos si es necesario.*

## Instalación de paquetes necesarios

Para comenzar, necesitamos una terminal Puedes abrir la que ya viene por defecto presionando el icono en la barra de tareas o buscando 'Terminal' en el menú de aplicaciones. 
Una vez que tengas la terminal abierta, vamos a ejecutar dos comandos, el primero se va encargar de actualizar los repositorios y en el segundo vamos a instalar los paquetes necesarios.
```
# sudo apt update
```

![aptupdate](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-35-56.png)

```
# sudo apt install git gh docker docker.io docker-compose
```
![install](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-46-10.png)

*Probablemente al ejecutar el segundo comando apt te pregunte si quieres continuar con la instalación. Ingresa 'Y' y presionas *enter* para seguir con la instalación.*

## Iniciar sesión en Github

Después de instalar los paquetes necesarios. Vamos a iniciar sesión en nuestra cuenta de github a través de **Github CLI**, que es la herramienta oficial de github para poder trabajar a través de lineas de comando.

Para poder 'autenticarnos', gh nos va a dar una serie de opciones que vamos a ir eligiendo a través de las capturas que ire dejando. para ello ejecutamos el siguiente comando. 
```
# gh auth login
```

![account](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-37-24.png)

![https](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-37-31.png)

![credentials](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-37-41.png)

En este punto, al seleccionar "Login with a web browser" y presionar enter (y presionar enter nuevamente). Se nos va a abrir el navagador para poder iniciar sesión en nuestra cuenta. Una vez hecho esto nos va a pedir un codigo de 8 digitos que como ven en esta captura se encuentra en la terminal, en mi caso fue E1D8 C3F1. 

![auth](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-37-50.png)

Aca nos va a pedir autorización para poder acceder a los proyectos de organizaciones a las que estamos vinculados, a la cual presionamos "Authorize github".

![browser](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-38-17.png)


## Clonar los repositorios y detalles sobre la rama feature/deployment

Ahora que completamos el login, podemos proceder a clonar los repositorios que necesitamos. Pero antes vamos a crear una carpeta para el proyecto. En mi caso la voy a llamar "disilab" pero eso queda a criterio de ustedes. 

Creamos la carpeta disilab y la vez usamos *cd* para ingresar en la carpeta del proyecto
```
# mkdir disilab && cd disilab
```
Ahora vamos a clonar el repositorio del frontend
```
# gh repo clone disilab-frba-utn-edu-ar/t2-s3-socios-front
```
Hacemos lo mismo con el repositorio del backend 
```
# gh repo clone disilab-frba-utn-edu-ar/t2-s3-socios-back
```
![disilabclone](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-42-06.png)

Una vez realizado esto, si ejecutamos:
```
# ls -l
```

Deberíamos poder ver las dos carpetas que se clonaron del repositorio. 
![ls](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-42-19.png)

Ahora vamos a ejecutar dos comandos que lo que hacen es básicamente ingresar a cada una de las carpetas y cambiar la rama a feature/deployment (ejecútelos tal cual en el orden que esta abajo).
```
# cd t2-s3-socios-back/ && git switch feature/deployment
```
```
# cd ../t2-s3-socios-front/ && git switch feature/deployment
```
> *Nota: esto se hace ya que en el momento que se realiza este README, tanto en el back como en el front feature/deployment es la única rama que garantiza compatibilidad al momento de ejecutar el entorno con docker. En el futuro es probable que no necesite hacer esto (o incluso que esta rama ya no exista), ante cualquier duda puede consultar a su DevOps de confianza*

![cd](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-45-06.png)


## (Opcional) Agregamos nuestro usuario al grupo docker
> IMPORTANTE: si bien es completamente posible ejecutar docker sin necesidad de este paso, cada vez que queramos ejecutar el comando tenemos que agregar `sudo` por delante y posiblemente escribir nuestra contraseña de usuario más de una vez. Para evitarnos 'semejante' molestia es por lo que vamos a completar este paso si es que queremos ejecutar docker sin necesidad de llamar a `sudo`.

Primeramente vamos a ejecutar `docker ps` (Comando que sirve para ver información de los contenedores activos)

![noroot](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-32-05.png)

Como ven tenemos un *permission denied* porque nuestro usuario no tiene permisos para comunicarse con el demonio que administra docker. Para solucionar esto vamos a ejecutar el siguiente comando
```
# sudo usermod -aG docker ${USER}
```
Para poder comprobar que estamos en el grupo docker podemos ejecutar el siguiente comando que lista todos los grupos que existen, a su vez filtramos esa lista por la palabra 'docker'
```
# cat /etc/group | grep docker
```
![group](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-33-02.png)

Lamentablemente y a pesar de que los cambios ya estén hechos, si ejecutamos `docker ps` seguimos teniendo el mismo problema. Para esto simplemente reiniciamos nuestra maquina para los cambios surtan efecto. Esto lo hacemos con:
```
# reboot   
```
*Si tiene no tiene permisos agregue sudo por delante*

## Docker Compose

Llegados a este punto ya podemos ejecutar docker para levantar el entorno. Con el siguiente comando:
```
# docker-compose up                  
```
![dc](https://github.com/disilab-frba-utn-edu-ar/t2-s3-socios-front/blob/integration/.images_readme/Screenshot%20from%202023-10-13%2023-46-59.png)

- *Agregue el parámetro -d si quiere que se libere la terminal al desplegar el entorno*
- *Para eliminar los contenedores creados puede ejecutar `docker-compose down` (asegúrese de estar en la misma carpeta donde ejecuto el up)*
- *Si modifico algún archivo de su proyecto, es probable que al ejecutar docker-compose no haga los cambios porque este levantando los contenedores a partir de una imagen anterior. Para solucionar eso debe ejecutar `docker-compose rm -f` y luego levantar el entorno con `docker-compose up --build`*
- *Dependiendo en que distribución se encuentre puede que le diga que `docker-compose` no es un comando valido, en ese caso ejecute `docker compose` (Sin el guion en el medio)* 

> Para acceder al frontend desde el navegador puede ingresar a http://localhost:4200
> Para acceder al backend desde el navegador puede ingrasar a http://localhost:8080

#### ~~Black hole~~ RUN npm install 
Probablemente se encuentre en este punto y piense que docker simplemente se "congelo" o algo así, no se preocupe. Por lo general la instalación de los módulos de node son lentos así que tenga paciencia (también aplica en menor medida a las dependencias que instala maven al momento de construir el backend)  



