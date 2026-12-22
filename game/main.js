import { connectSensor } from "./connectSensor.js";
import { gameScene } from "./game.js";
import { k } from "./kaplayLoader.js";
// Tangkap event saat kabel USB dicabut secara fisik

// Scene Menu
k.scene("menu", () => {
    const button = k.add([
        k.text("Klik untuk Hubungkan Sensor", { size: 28 }),
        k.pos(k.center()),
        k.anchor("center"),
        k.area(),
    ]);

    

    button.onClick(async () => {
        button.text = "Menghubungkan...";
        const berhasil = await connectSensor();
        if (berhasil) {
            k.go("game");
        } else {
            button.text = "Gagal! Klik untuk Coba Lagi";
        }
    });
});

// Scene Game
k.scene("game", () => {
    gameScene();
});

k.go("menu");
