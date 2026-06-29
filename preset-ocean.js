// preset-ocean.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("ocean", {
            name: "Deep Ocean",
            color1: "#00f5d4", // Kirkas turkoosi
            color2: "#00bbf9" , // Meren sininen
            color3: "#003566", // Syvänteiden tummansininen
            glowColor: "#00bbf9",
            glowSize: 18,
            gradientDirection: "vertical",
            amplitudeScale: 1.4,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#000814",

            showMiniWaveform: true,
            miniScale: 0.25,
            miniColor1: "#00f5d4",
            miniColor2: "#00bbf9",
            miniColor3: "#003566",
            miniGlowSize: 12,
            miniGlowColor: "#00f5d4",

            commentFontFamily: "sans-serif",
            commentFontSize: 11,
            commentIsBold: false,
            commentIsItalic: true,
            commentTextColor: "#e0f2fe",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#001d3d",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Rannikko (Intro)", color: "#38bdf8" },
                { startRatio: 0.2, endRatio: 0.5, label: "Pinnalla (Verse)", color: "#0ea5e9" },
                { startRatio: 0.5, endRatio: 0.8, label: "Syvänne (Chorus)", color: "#0284c7" },
                { startRatio: 0.8, endRatio: 1.0, label: "Abyssi (Outro)", color: "#0c4a6e" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#003566", threshold: 0.0, label: "Syrjämatalat" },
                { minHz: 4000, maxHz: 20000, color: "#00f5d4", threshold: 0.0, label: "Kupla" }
            ]
        });
    }
})();