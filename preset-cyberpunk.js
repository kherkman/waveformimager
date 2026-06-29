// preset-cyberpunk.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("cyberpunk", {
            name: "Cyberpunk Neon",
            color1: "#ff007f", // Neon-pinkki
            color2: "#9d00ff", // Violetti hehku
            color3: "#00ffff", // Neon-syaani
            glowColor: "#9d00ff",
            glowSize: 20,
            gradientDirection: "horizontal",
            amplitudeScale: 1.2,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#050010", // Erittäin tumma violetti tausta

            showMiniWaveform: true,
            miniScale: 0.3,
            miniColor1: "#00ffff",
            miniColor2: "#9d00ff",
            miniColor3: "#ff007f",
            miniGlowSize: 10,
            miniGlowColor: "#00ffff",

            commentFontFamily: "'Courier Prime', monospace",
            commentFontSize: 12,
            commentIsBold: true,
            commentIsItalic: false,
            commentTextColor: "#ffffff",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#120024",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Boot (Intro)", color: "#14b8a6" },
                { startRatio: 0.2, endRatio: 0.5, label: "System (Verse)", color: "#a855f7" },
                { startRatio: 0.5, endRatio: 0.8, label: "HACK (Chorus)", color: "#ec4899" },
                { startRatio: 0.8, endRatio: 1.0, label: "Disconnect (Outro)", color: "#3b82f6" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#ff007f", threshold: 0.0, label: "Sub-Basso" },
                { minHz: 4000, maxHz: 20000, color: "#00ffff", threshold: 0.0, label: "Sihinä" }
            ]
        });
    }
})();