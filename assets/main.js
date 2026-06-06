console.log("main.js caricato");

let filmLength = prompt("inserisci la durata del film in minuti", "160");

// destructuring
const [ore, minuti] = getDuration(filmLength);
// const ore = results[0];
// const minuti = results[1];

// console.log(results);

console.log("Il film dura", ore, "e", minuti, "minuti");



function getDuration(filmLength) {

    if (typeof (filmLength) !== 'number') {
        filmLength = Number(filmLength);
    }

    if (filmLength < 0) {
        return 'errore, il minutaggio non è corretto';
    }

    const ore = parseInt(filmLength / 60);
    const minuti = filmLength % 60;

    return [ore, minuti];
    // return `il film dura ${ore} ore e ${minuti} minuti`;
}