import kaplay from "./kaplay.mjs";

export const k = kaplay({
    global: false,
    background: [100, 100, 100],
    crisp: true,
});

await k.loadSprite("candle", "./assets/candle.png");
await k.loadSprite("fire", "./assets/fire_spritesheet.png", {
    sliceX: 3,
    anims: {
        default: {from: 0, to: 2, speed: 8, loop: true}
    }
})