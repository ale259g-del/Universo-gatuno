$(document).ready(function () {
    let imagenes = $(".banner img");
    let totalImagenes = imagenes.length;
    let indiceActual = 0;
    function cambiarImagen() {
        imagenes.eq(indiceActual).fadeOut(800, function() {
            indiceActual = (indiceActual + 1) % totalImagenes;
            imagenes.eq(indiceActual).fadeIn(800);
        });
    }
    imagenes.hide();
    imagenes.eq(0).show();
    setInterval(cambiarImagen, 3000);
    $(".banner").hover(
        function() {
            $(this).addClass("paused");
        },
        function() {
            $(this).removeClass("paused");
        }
    );
});
