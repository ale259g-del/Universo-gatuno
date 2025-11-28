$(document).ready(function () {
    let imagenes = $(".banner img");
    let i = 0;
    function cambiarImagen() {
        imagenes.hide();
        imagenes.eq(i).fadeIn(800);
        i = (i + 1) % imagenes.length;
    }
    cambiarImagen();
    setInterval(cambiarImagen, 2500);
});