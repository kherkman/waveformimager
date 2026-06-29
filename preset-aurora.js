// preset-aurora.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("aurora", {
            name: "Nordic Aurora",
            color1: "#00ffcc", // Syaani revontuli
            color2: "#33cc33", // Kirkas vihreä loiste
            color3: "#6600cc", // Syvä yönsininen/violetti
            glowColor: "#33cc33",
            glowSize: 20,
            gradientDirection: "vertical",
            amplitudeScale: 1.2,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#020308", // Sysimusta yötaivas

            showMiniWaveform: true,
            miniScale: 0.25,
            miniColor1: "#ffffff",
            miniColor2: "#00ffcc",
            miniColor3: "#6600cc",
            miniGlowSize: 10,
            miniGlowColor: "#00ffcc",

            commentFontFamily: "'Courier Prime', monospace",
            commentFontSize: 12,
            commentIsBold: true,
            commentIsItalic: false,
            commentTextColor: "#ffffff",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#0c1524",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Hämäryys (Intro)", color: "#1e293b" },
                { startRatio: 0.2, endRatio: 0.5, label: "Pakkanen (Verse)", color: "#0f766e" },
                { startRatio: 0.5, endRatio: 0.8, label: "Kajastus (Chorus)", color: "#0d9488" },
                { startRatio: 0.8, endRatio: 1.0, label: "Kaamos (Outro)", color: "#111827" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#6600cc", threshold: 0.0, label: "Maa" },
                { minHz: 4000, maxHz: 20000, color: "#00ffcc", threshold: 0.0, label: "Taivas" }
            ]
        });
    }
})();