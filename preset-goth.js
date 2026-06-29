// preset-goth.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("goth", {
            name: "Industrial Goth",
            color1: "#ffffff", // Karu valkoinen
            color2: "#6b7280", // Teräksenharmaa
            color3: "#111827", // Nokimusta
            glowColor: "#990000", // Verenpunainen hohto
            glowSize: 25,
            gradientDirection: "vertical",
            amplitudeScale: 1.4,
            renderQuality: 1.0,
            
            showCanvasBg: true,
            canvasBgColor: "#050505", // Täysin musta

            showMiniWaveform: true,
            miniScale: 0.3,
            miniColor1: "#ffffff",
            miniColor2: "#111827",
            miniColor3: "#990000",
            miniGlowSize: 15,
            miniGlowColor: "#990000",

            commentFontFamily: "sans-serif",
            commentFontSize: 12,
            commentIsBold: true,
            commentIsItalic: false,
            commentTextColor: "#ffffff",
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#1a0000",

            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Synkkyys (Intro)", color: "#374151" },
                { startRatio: 0.2, endRatio: 0.5, label: "Särökitara (Verse)", color: "#111827" },
                { startRatio: 0.5, endRatio: 0.8, label: "Verikuu (Chorus)", color: "#7f1d1d" },
                { startRatio: 0.8, endRatio: 1.0, label: "Hiljaisuus (Outro)", color: "#030712" }
            ],

            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#990000", threshold: 0.0, label: "Kone" },
                { minHz: 4000, maxHz: 20000, color: "#ffffff", threshold: 0.0, label: "Metalli" }
            ]
        });
    }
})();