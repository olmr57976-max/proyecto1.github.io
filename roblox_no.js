function roblox_no() 
{
    const boton = document.getElementById("boton");
    boton.style.display = "none"; 
    const url = "https://www.roblox.com/es";
    window.open(url, "_blank"); 
    const parrafo = document.querySelector("p"); // Selecciona el primer <p>
    if (parrafo) {
        parrafo.remove(); // Elimina el párrafo
    }
}
