// preset-retro.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("retro", {
            name: "Retro Synth",
            color1: "#f43f5e", // Sunset Rose
            color2: "#d946ef", // Neon Magenta
            color3: "#3b82f6", // Outrun Blue
            glowColor: "#d946ef",
            glowSize: 22,
            gradientDirection: "horizontal",
            amplitudeScale: 1.1,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#180029",

            showMiniWaveform: true,
            miniScale: 0.3,
            miniColor1: "#3b82f6",
            miniColor2: "#f43f5e",
            miniColor3: "#d946ef",
            miniGlowSize: 15,
            miniGlowColor: "#d946ef",

            commentFontFamily: "'Courier Prime', monospace",
            commentFontSize: 14,
            commentIsBold: true,
            commentIsItalic: true,
            commentTextColor: "#ffe4e6",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#320042",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Vasen Kaista (Intro)", color: "#2563eb" },
                { startRatio: 0.2, endRatio: 0.5, label: "Kiihdytys (Verse)", color: "#c026d3" },
                { startRatio: 0.5, endRatio: 0.8, label: "AURINKO (Chorus)", color: "#db2777" },
                { startRatio: 0.8, endRatio: 1.0, label: "Hämärä (Outro)", color: "#0891b2" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#ff2a5f", threshold: 0.0, label: "Moottori" },
                { minHz: 4000, maxHz: 20000, color: "#2af5ff", threshold: 0.0, label: "Kipinät" }
            ]
        });
    }
})();