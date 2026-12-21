import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function distanceGame(game){
    const player = game.add([
        k.rect(40, 40),
        k.pos(k.width() / 2, k.height() / 2),
        k.anchor("center"),
        k.color(0, 255, 150),
    ]);

    game.onUpdate(() => {

        if (sensorHub.data.distance > 0) {
            const targetY = k.mapc(sensorHub.data.distance, 5, 40, k.height() - 50, 50);
            player.pos.y = k.lerp(player.pos.y, targetY, 0.15);
        }
    })
}