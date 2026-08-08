const heroes = require('../db/science.js');

const heroeController = {
    list: (req, res) => {
        // Obtenemos solo los nombres de los científicos del array
        const listaNombres = heroes.map(h => h.nombre);
        res.send(listaNombres.join(', '));
    },
    detail: (req, res) => {
        const id = parseInt(req.params.id);
        const heroe = heroes.find(h => h.id === id);

        if (!heroe) {
            return res.send("No encontramos al científico indicado. Por favor, elija otro id");
        }
        res.send(`Hola, mi nombre es ${heroe.nombre} y soy ${heroe.profesion}`);
    },
    bio: (req, res) => {
        const id = parseInt(req.params.id);
        const ok = req.params.ok;
        const heroe = heroes.find(h => h.id === id);

        if (!heroe) {
            return res.send("No encontramos al científico indicado para mostrar su biografía");
        }

        if (ok === 'ok') {
            res.send(`${heroe.nombre}: ${heroe.resenia}`);
        } else {
            res.send(`${heroe.nombre}: Lamento que no desees saber más de mí :(`);
        }
    }
};

module.exports = heroeController;
