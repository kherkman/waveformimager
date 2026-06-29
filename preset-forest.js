// preset-forest.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("forest", {
            name: "Forest Mist",
            color1: "#a7f3d0", // Kevyt minttu
            color2: "#10b981", // Smaragdinvihreä
            color3: "#064e3b", // Havunvihreä
            glowColor: "#059669",
            glowSize: 15,
            gradientDirection: "vertical",
            amplitudeScale: 1.0,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#0b130e",

            showMiniWaveform: true,
            miniScale: 0.2,
            miniColor1: "#d1fae5",
            miniColor2: "#10b981",
            miniColor3: "#047857",
            miniGlowSize: 8,
            miniGlowColor: "#10b981",

            commentFontFamily: "'Playpen Sans', cursive", // Pehmeä käsinkirjoitusmaisuus
            commentFontSize: 12,
            commentIsBold: true,
            commentIsItalic: true,
            commentTextColor: "#ecfdf5",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#062f1e",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Sumu (Intro)", color: "#4b5563" },
                { startRatio: 0.2, endRatio: 0.5, label: "Lehvästö (Verse)", color: "#059669" },
                { startRatio: 0.5, endRatio: 0.8, label: "Kukinta (Chorus)", color: "#10b981" },
                { startRatio: 0.8, endRatio: 1.0, label: "Juuret (Outro)", color: "#374151" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#064e3b", threshold: 0.0, label: "Muru" },
                { minHz: 4000, maxHz: 20000, color: "#a7f3d0", threshold: 0.0, label: "Suhina" }
            ]
        });
    }
})();