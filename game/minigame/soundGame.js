import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function soundGame(game){
    game.add([
        k.sprite("candle"),
        k.pos(k.center().x, k.center().y + 100),
        k.anchor("center"),
    ]).add([
        k.sprite("fire", {anim: "default"}),
        k.anchor("center"),
        k.pos(-5, -230),
        k.opacity(1),
        "fire",
    ])
    const fire = game.get("fire", {recursive: true})[0];

    const commandText = game.get("command-text", {recursive: true})[0];

    const counterText = game.get("counter-text", {recursive: true})[0];

    commandText.text = "Blow the candle!"

    game.onUpdate(() => {
        if (sensorHub.data.sound >= 150){
            if (fire.opacity != 0) {game.enterState("cleared")}
            fire.opacity = 0;
        }
    })
}