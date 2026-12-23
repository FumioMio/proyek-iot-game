import { k } from "../kaplayLoader.js";
import { sensorHub } from "../connectSensor.js";

export function distanceGame2(game){
    const scale = 25;

    let running = true;

    const player = game.add([
        k.circle(40),
        k.anchor("center"),
        k.pos(k.center()),
        k.color(k.Color.YELLOW),
        k.area({isSensor: true}),
    ])

    const wide = 300;

    game.loop(4, () => {
        if (!running) return;
        const randPipeHeight = Math.max(Math.floor(Math.random() * (k.height() - wide)), 100);

        game.add([
            k.rect(150, randPipeHeight),
            k.color(k.Color.BLACK),
            k.area({isSensor: true}),
            k.anchor("topleft"),
            k.pos(k.width() - 20, 0),
            k.move(k.vec2(-1, 0), 120),
            "obstacle",
            k.offscreen({destroy: true})
        ]);

        game.add([
            k.rect(150, k.height() - randPipeHeight -wide),
            k.color(k.Color.BLACK),
            k.area({isSensor: true}),
            k.anchor("botleft"),
            k.pos(k.width() - 20, k.height()),
            k.move(k.vec2(-1, 0), 120),
            "obstacle",
            k.offscreen({destroy: true})
        ]);
    })

    player.onCollide("obstacle", () => {
        if (!running) return;
        running = false;
        const obstacles = game.get("obstacle", {recursive: true});
        obstacles.forEach((obstacle) => {
            obstacle.paused = true;
        })
        game.enterState("failed");
    })
    
    const gameTime = game.wait(20, () => {
        if (!running) return;
        running = false;
        game.enterState("cleared");
    })

    const commandText = game.get("command-text", {recursive: true})[0];

    game.onUpdate(() => {

        if (!running) return;

        commandText.text = "Survive in " + (Math.floor(gameTime.timeLeft) + 1) + " !";

        if (sensorHub.data.distance > 0) {
            const targetY = k.mapc(sensorHub.data.distance, 1, 20, k.height(), 20);
            player.pos.y = k.lerp(player.pos.y, targetY, 0.15);
        }
    });
}