import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function lightGame(game){

    let running = true;

    const player = game.add([
        k.rect(40, 40),
        k.pos(k.center().x, k.height() - 50),
        k.anchor("center"),
        k.color(k.Color.MAGENTA),
    ])
    const doll = game.add([
        k.polygon([k.vec2(-20, -20), k.vec2(0, 20), k.vec2(20, -20)]),
        k.color(k.Color.RED),
        k.pos(k.center().x, k.center().y - 150),
        k.rotate(),
        k.timer(),
    ])

    function dollCount(){
        const count = k.randi(2, 15);
        k.wait(count, () => {
            k.tween(doll.angle, doll.angle + 180, 1, (angle) => doll.rotateTo(angle), k.easings.easeOutBack);
    
            dollCount();
        })

    }

    doll.rotateTo(180);

    dollCount();

    game.onUpdate(() => {

        if (!running) return;

        if (sensorHub.data.light === 0) {
            player.move(k.vec2(0, -20));
            player.color = k.Color.MAGENTA;
        }
        else{
            player.color = k.Color.BLACK;
        }
        if (player.pos.y >= doll.pos.y) {
            running = false;
            game.enterState("cleared")
        }
    })
}