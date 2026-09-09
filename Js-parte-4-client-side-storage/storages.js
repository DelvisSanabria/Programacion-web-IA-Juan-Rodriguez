// localstorage permite guardar datos en el navegador del usuario, incluso después de cerrar la pestaña o el navegador.

//Guardar un dato en localStorage
localStorage.setItem('nombre', 'Delvis');

//Recuperar un dato de localStorage
const nombre = localStorage.getItem('nombre');
console.log(nombre); // Imprime: Delvis

//Eliminar un dato de localStorage
localStorage.removeItem('nombre');

//Limpiar todo el localStorage
localStorage.clear();

//SessionStorage permite guardar datos en el navegador del usuario, pero solo durante la sesión actual. Una vez que se cierra la pestaña o el navegador, los datos se eliminan.

//Guardar un dato en sessionStorage
sessionStorage.setItem('nombre', 'Delvis');

//Recuperar un dato de sessionStorage
const nombreSession = sessionStorage.getItem('nombre');
console.log(nombreSession); // Imprime: Delvis

//Eliminar un dato de sessionStorage
sessionStorage.removeItem('nombre');

//Limpiar todo el sessionStorage
sessionStorage.clear();

//Cookies permiten guardar datos en el navegador del usuario, pero tienen un tamaño limitado y se envían al servidor con cada solicitud HTTP.

//Guardar una cookie
document.cookie = "nombre=Delvis; max-age=3600"; 

console.log(document.cookie); // Imprime: nombre=Delvis
//Recuperar una cookie
const cookies = document.cookie.split(';');
const nombreCookie = cookies.find(cookie => cookie.trim().startsWith('nombre='));
if (nombreCookie) {
    const nombreValue = nombreCookie.split('=')[1];
    console.log(nombreValue); // Imprime: Delvis
}