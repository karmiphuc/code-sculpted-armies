# The trailer

Films the kit's own soldiers, towns and battle rules through a cine lens. Nothing in `skills/` is changed: each run works in a copy of the kit under `out/trailer`.

```
npm install                                              once, for playwright-core
node trailer/shoot.mjs still board                       real frames of every shot
node trailer/shoot.mjs still try shots=ride,clash w=1920 some shots, larger
node trailer/shoot.mjs film take shots=ride w=1920       a whole shot, 24 pictures a second (needs ffmpeg for the mp4)
```

Needs Node 20, Python 3 and Chrome. `CHROME_PATH` names another Chrome. Use a computer with a graphics card for whole shots.

| File | What |
|---|---|
| `shots.json` | The shots: town, men, camera, light. `look` holds what they share |
| `shoot.mjs` | Sets the stage and takes the pictures |
| `film.js` | The film look: dust and light rays, soft focus, glow, colours, grain |

## A shot

- Places are right, down and height in tiles, seen from the play camera. `eye` and `to` are the camera and what it looks at; `eye2` and `to2` where they end.
- `men`: a group marches as `speed` says, `turn` degrees away from the camera. A horse walks below 1.35, trots up to 2.65 and gallops from about 3.4. Much slower than 1, and it glides.
- `follow` ties the camera to a group. `rules: 1` lets the game itself fight: a group attacks the group in `hits`.
- `sun` is the side the sun stands on, 0 behind the army, and `up` its height in degrees.

## Still weak

- Banners and cloth have jagged edges near the lens. There is no motion blur and no sound.
- The low sun shows the grain of painted shields as stripes.
- The charge gallops, but looks too calm.
- No title and no music yet, so no cut either.

The film look is adapted from [threejs-cinematic-skill-for-agents](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) by Michael Heina, MIT, see `LICENSE-cinematic-skill`.
