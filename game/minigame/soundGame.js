import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function soundGame(game){
    const fire = game.add([
        k.circle(100),
        k.pos(k.center()),
        k.anchor("center"),
        k.color(k.Color.YELLOW),
    ]);

    game.onUpdate(() => {
        if (sensorHub.data.sound >= 100){
            fire.color = k.Color.BLACK
        }
    })
}