// preset-vintage.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("vintage", {
            name: "Vintage Vinyl",
            color1: "#f59e0b", // Sinappikeltainen
            color2: "#d97706", // Lämmin meripihka
            color3: "#78350f", // Syvä pähkinänruskea
            glowColor: "#d97706",
            glowSize: 12,
            gradientDirection: "vertical",
            amplitudeScale: 1.0,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#fdf6e3", // Lämmin kellertävä paperitausta

            showMiniWaveform: true,
            miniScale: 0.2,
            miniColor1: "#78350f",
            miniColor2: "#d97706",
            miniColor3: "#f59e0b",
            miniGlowSize: 5,
            miniGlowColor: "#d97706",

            commentFontFamily: "'Playfair Display', serif",
            commentFontSize: 13,
            commentIsBold: true,
            commentIsItalic: true,
            commentTextColor: "#3f200f",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#f5e6c4",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "A-puoli (Intro)", color: "#d97706" },
                { startRatio: 0.2, endRatio: 0.5, label: "Neula laskee (Verse)", color: "#b45309" },
                { startRatio: 0.5, endRatio: 0.8, label: "Kertosäe (Chorus)", color: "#78350f" },
                { startRatio: 0.8, endRatio: 1.0, label: "Ura loppuu (Outro)", color: "#451a03" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#78350f", threshold: 0.0, label: "Kohina" },
                { minHz: 4000, maxHz: 20000, color: "#f59e0b", threshold: 0.0, label: "Kihinä" }
            ]
        });
    }
})();