// preset-pastelsky.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("pastelsky", {
            name: "Pastel Sky",
            color1: "#fbcfe8", // Hattarapinkki
            color2: "#c084fc", // Pehmeä laventeli
            color3: "#38bdf8", // Pastellisinituuli
            glowColor: "#fbcfe8",
            glowSize: 15,
            gradientDirection: "horizontal",
            amplitudeScale: 1.0,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#faf5ff", // Kevyt pehmeä tausta

            showMiniWaveform: true,
            miniScale: 0.25,
            miniColor1: "#38bdf8",
            miniColor2: "#fbcfe8",
            miniColor3: "#c084fc",
            miniGlowSize: 8,
            miniGlowColor: "#fbcfe8",

            commentFontFamily: "'Playpen Sans', cursive",
            commentFontSize: 12,
            commentIsBold: true,
            commentIsItalic: true,
            commentTextColor: "#4c1d95",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#fae8ff",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Aamurusko (Intro)", color: "#f472b6" },
                { startRatio: 0.2, endRatio: 0.5, label: "Pilvissä (Verse)", color: "#c084fc" },
                { startRatio: 0.5, endRatio: 0.8, label: "Sateenkaari (Chorus)", color: "#38bdf8" },
                { startRatio: 0.8, endRatio: 1.0, label: "Iltahämärä (Outro)", color: "#818cf8" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#c084fc", threshold: 0.0, label: "Pehmeä" },
                { minHz: 4000, maxHz: 20000, color: "#38bdf8", threshold: 0.0, label: "Kimalle" }
            ]
        });
    }
})();