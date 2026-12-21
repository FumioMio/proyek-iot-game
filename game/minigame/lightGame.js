import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function lightGame(game){
    const player = game.add([
        k.rect(100, 100),
        k.pos(k.center()),
        k.anchor("center"),
        k.color(k.Color.WHITE),
    ])

    game.onUpdate(() => {
        if (sensorHub.data.light == 1){
            player.color = k.Color.BLACK
        }else {
            player.color = k.Color.WHITE
        }
    })
}