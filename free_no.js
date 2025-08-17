function free_no() 
{

    const p1 = document.getElementById("p1");
    const p2 = document.getElementById("p2");
    if (p1) p1.remove();
    if (p2) p2.remove();
    const titulo = document.getElementById("titulo");
    titulo.textContent = "Demasiado tarde... ya lo jugaste 😈(pecador)";
    const boton = document.getElementById("boton");
    boton.style.display = "none"; 
    const url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
    window.open(url, "_blank"); 
}