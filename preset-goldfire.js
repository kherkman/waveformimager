// preset-goldfire.js
(function() {
    if (window.registerWaveformPreset) {
        window.registerWaveformPreset("goldfire", {
            name: "Gold and Fire",
            color1: "#ffe066", // Lämmin kulta
            color2: "#ff5500", // Kirkas tuli
            color3: "#4a0000", // Syvä hiillos
            glowColor: "#ff7700",
            glowSize: 25,
            gradientDirection: "vertical",
            amplitudeScale: 1.3,
            renderQuality: 1.0,
            
            // Kanvaasin tumma tausta kytketään päälle
            showCanvasBg: true,
            canvasBgColor: "#07070a",

            // Pikku-aaltomuoto keskelle
            showMiniWaveform: true,
            miniScale: 0.25,
            miniColor1: "#ffffff",
            miniColor2: "#ffcc00",
            miniColor3: "#ff3300",
            miniGlowSize: 12,
            miniGlowColor: "#ff5500",

            // Kommenttien fontit ja tyylit teeman mukaan
            commentFontFamily: "'Playfair Display', serif", // Tyylikäs Serif
            commentFontSize: 13,
            commentIsBold: true,
            commentIsItalic: false,
            commentTextColor: "#fffbeb", // Lämmin norsunluu
            commentRotation: 0,
            showCommentBg: true,
            commentBgColor: "#2a0c02", // Syvä poltettu oranssi

            // Rakenneosiot teeman mukaan (Liekki, Hiillos, Räjähdys...)
            songSections: [
                { startRatio: 0.0, endRatio: 0.2, label: "Kipinä (Intro)", color: "#ea580c" },
                { startRatio: 0.2, endRatio: 0.5, label: "Liekki (Verse)", color: "#dc2626" },
                { startRatio: 0.5, endRatio: 0.8, label: "Räjähdys (Chorus)", color: "#eab308" },
                { startRatio: 0.8, endRatio: 1.0, label: "Tuhka (Outro)", color: "#4b5563" }
            ],

            // Taajuusväritys (Bassoilla punainen hehku, diskanteilla keltainen)
            hzRanges: [
                { minHz: 20, maxHz: 250, color: "#ef4444", threshold: 0.0, label: "Basso" },
                { minHz: 4000, maxHz: 20000, color: "#f59e0b", threshold: 0.0, label: "Diskantti" }
            ]
        });
    }
})();