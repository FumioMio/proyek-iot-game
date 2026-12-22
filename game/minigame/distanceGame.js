import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function distanceGame(game){
    const max_height = 15;
    const min_height = 5;

    let clear = false;

    const mySize = Math.max(Math.floor((Math.random() * 15) + 1), min_height);

    const ruler = game.add([
        k.rect(40, 40),
        k.pos(k.center().x, k.center().y + (mySize * 10)),
        k.anchor("bot"),
        k.color(k.Color.CYAN),
    ])

    const commandtext = game.get("command-text", {recursive: true})[0];

    
    game.onUpdate(() => {
        
        if (sensorHub.data.distance > 0 && !clear) {
            const targetY = k.mapc(sensorHub.data.distance, 1, 40, 1, 50);
            ruler.height = k.lerp(ruler.height, targetY * 10, 0.15);
            commandtext.text = "Match the size! " + String(mySize) + " " + String(Math.floor(targetY) + 1);
            
            if (targetY >= mySize - 2 && targetY <= mySize + 2){
                if (!clear) {game.enterState("cleared")}
                clear = true;
            }
        }
    })
}