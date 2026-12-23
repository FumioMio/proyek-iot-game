import { k } from "./kaplayLoader.js";
import { sensorHub, connectSensor } from "./connectSensor.js";
import { distanceGame } from "./minigame/distanceGame.js";
import { lightGame } from "./minigame/lightGame.js";
import { soundGame } from "./minigame/soundGame.js";
import { distanceGame2 } from "./minigame/distanceGame_2.js";

const compliment = [
    "Good job!",
    "Nice one!",
    "Not bad!",
    "Great!"
]

const insult = [
    "You failed!",
    "Try harder!",
    "Seriously?"
]

export function gameScene(){

    const game = k.add([
        k.timer(),
        k.state("playing", ["playing", "cleared", "failed"])
    ]);

    const randPick = (Math.floor(Math.random() * 4) + 1);

    let gamePick = 2;

    //k.debug.log(gamePick);

    const infoText = game.add([
        k.text("Menunggu data sensor...", { size: 22 }),
        k.pos(20, 20),
        k.z(10)
    ]);
    
    const commandText = game.add([
        k.text("Waiting command...", {align: "center"}),
        k.anchor("center"),
        k.pos(k.center().x, k.center().y - 250),
        "command-text",
        k.z(10)
    ])

    const counterText = game.add([
        k.text("", {align: "right"}),
        k.pos(20, k.center().y + 200),
        "counter-text",
        k.z(10)
    ])

    switch (gamePick) {
        case 1:
            distanceGame(game);
            break;
        
        case 2:
            lightGame(game);
            break;
        
        case 3:
            soundGame(game);
            break;
    
        default:
            distanceGame2(game);
            break;
    }

    
    // --- UI ALERT DISCONNECT (Tersembunyi saat normal) ---
    const alertBox = k.add([
        k.rect(k.width() * 0.8, 180, { radius: 12 }),
        k.pos(k.center()),
        k.anchor("center"),
        k.color(180, 30, 30),
        k.outline(4, k.rgb(255, 255, 255)),
        k.z(100), // Selalu di lapisan paling depan
    ]);
    alertBox.hidden = true;
    
    const alertText = alertBox.add([
        k.text("PERINGATAN: SENSOR DISCONNECT!", { size: 22, align: "center", width: k.width() * 0.75 }),
        k.pos(0, -30),
        k.anchor("center"),
    ]);
    
    const reconnectBtn = alertBox.add([
        k.text("[ Klik di sini untuk Reconnect ]", { size: 20 }),
        k.pos(0, 45),
        k.anchor("center"),
        k.color(255, 230, 100),
        k.area(),
    ]);
    
    reconnectBtn.onClick(async () => {
        if (!sensorHub.isConnected) {
            reconnectBtn.text = "Menghubungkan ulang...";
            const ok = await connectSensor();
            if (ok) {
                alertBox.hidden = true;
                reconnectBtn.text = "[ Klik di sini untuk Reconnect ]";
            } else {
                reconnectBtn.text = "Gagal! Klik lagi untuk Reconnect";
            }
        }
    });

    let myTimer;
    
    game.onStateEnter("cleared", () => {
        myTimer = game.wait(5, () => {
            k.go("game")
        });
        commandText.text = compliment[Math.floor(Math.random() * compliment.length)];
    })

    game.onStateEnter("failed", () => {
        myTimer = game.wait(5, () => {
            k.go("game")
        });
        commandText.text = insult[Math.floor(Math.random() * insult.length)];
    })

    // --- GAME LOOP ---
    k.onUpdate(() => {
        // Cek apakah ESP8266 berhenti mengirim data > 1.5 detik (Watchdog)
        if (sensorHub.isConnected && Date.now() - sensorHub.lastDataTime > 1500) {
            sensorHub.isConnected = false;
            sensorHub.disconnectReason = "Tidak ada data dari ESP8266 (> 1.5 detik).";
        }
    
        // Tampilkan atau sembunyikan alert sesuai status koneksi
        if (!sensorHub.isConnected) {
            alertBox.hidden = false;
            alertText.text = `SENSOR DISCONNECT!\n${sensorHub.disconnectReason}`;
            return; // Hentikan pergerakan game selama sensor terputus
        } else {
            alertBox.hidden = true;
        }
    
        // Logika game normal saat terhubung
        infoText.text = `Distance: ${sensorHub.data.distance} cm\nLight: ${sensorHub.data.light}\nSound: ${sensorHub.data.sound}`;
    
        if(k.isKeyPressed("enter")){
            k.go("game")
        }

        if (k.isKeyPressed("space")){
            game.paused = !game.paused
        }

        if (game.state != "playing") {
            counterText.text = String(Math.floor(myTimer.timeLeft) + 1);
        }
    });
}