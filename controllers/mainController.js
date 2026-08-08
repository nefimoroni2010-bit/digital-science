const mainController = {
    index: (req, res) => {
        res.send("Aquí encontrarás algunos de los científicos y matemáticos destacados en el mundo de la ciencia y de la programación. Esperamos te sorprendas.");
    },
    creditos: (req, res) => {
        res.send("Proyecto desarrollado por [Gabriel Dauma]. ¡Hecho con ❤️ en Digital House!");
    }
};

module.exports = mainController;
