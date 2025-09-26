


let drawing = false;
let pianoSynth;

function setup() {
    let canvas = createCanvas(600, 400);
    canvas.parent('canvas-container');
    background(51);
    // Inicializa el sintetizador de piano
    pianoSynth = new Tone.Sampler({
        urls: {
            "C4": "C4.mp3",
            "D#4": "Ds4.mp3",
            "F#4": "Fs4.mp3",
            "A4": "A4.mp3"
        },
        release: 1,
        baseUrl: "https://tonejs.github.io/audio/salamander/"
    }).toDestination();
}

function mousePressed() {
    drawing = true;
    Tone.start(); // Necesario para activar el audio en navegadores
}

function mouseReleased() {
    drawing = false;
}

function draw() {
    if (drawing && mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        stroke(255, 204, 0);
        strokeWeight(4);
        line(pmouseX, pmouseY, mouseX, mouseY);
    // Toca una nota de piano (C4, D#4, F#4, A4 según la posición X)
    let notes = ["C4", "D#4", "F#4", "A4"];
    let note = notes[Math.floor(map(mouseX, 0, width, 0, notes.length))];
    pianoSynth.triggerAttackRelease(note, 0.5);
    }
}
