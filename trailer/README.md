# The trailer

Films the kit's own soldiers, towns and battle rules through a cine lens. Nothing in `skills/` is changed: each run works in a copy of the kit under `out/trailer`.

```
npm install                                              once, for playwright-core
node trailer/shoot.mjs still board                       real frames of every shot
node trailer/shoot.mjs still try shots=ride,clash w=1920 some shots, larger
node trailer/shoot.mjs film take shots=ride w=1920       a whole shot, 24 pictures a second (needs ffmpeg for the mp4)
node trailer/shoot.mjs film take w=1920                  all shots
node trailer/cut.mjs take                                the finished trailer: out/trailer/take/trailer.mp4
```

Needs Node 20, Python 3 and Chrome. `CHROME_PATH` names another Chrome. Use a computer with a graphics card for whole shots.

| File | What |
|---|---|
| `shots.json` | The shots: town, men, camera, light. `look` holds what they share |
| `shoot.mjs` | Sets the stage and takes the pictures |
| `film.js` | The film look: dust and light rays, motion blur, soft focus, glow, colours, grain |
| `cut.mjs` | Joins the shots and lays the title over the last one |
| `moves.js` | Who goes where: every man has a place in his body of men and walks to it; the rules only strike and shoot |
| `check.py` | Reads what `shoot.mjs check` writes and reports men who slide, jump, spin or stand inside each other |
| `vienna.py` | Writes `vienna.json`, the shots of the film about Vienna 1683, each on a beat of the song |
| `vienna.js` | Their dress: winged hussars, the gilded leader, the war horn, Janissary caps, tents, rubble |
| `sound.py` | Lays cannon, volleys, steel, hooves, drums and the horn under a song |
| `title.png`, `card*.png` | The title and the cards of the story, set in Cinzel (SIL Open Font License) |

## A shot

- Places are right, down and height in tiles, seen from the play camera. `eye` and `to` are the camera and what it looks at; `eye2` and `to2` where they end.
- `men`: a group marches as `speed` says, `turn` degrees away from the camera. A horse walks below 1.35, trots up to 2.65 and gallops from about 3.4. Much slower than 1, and it glides.
- `follow` ties the camera to a group. `rules: 1` lets the game itself fight: a group attacks the group in `hits`.
- `rush` in `look` lowers the lances, `hooves` throws up dust, `shake` carries the camera on horseback. `plain: 1` shows the game's own view.
- `clear` takes the trees out of a strip: from right, down, to right, down, and how wide to each side.
- A marching shot is measured while it is filmed: when legs and ground differ by more than 3 cm a picture, it is refused.
- `like` takes everything from another shot and changes what stands here. `square: 1` lays the shot along the squares of the map, as walls need. `slow: 0.5` is half speed.
- `walls` are `[from, to, down, [gates]]`, `fort` single buildings `[kind, right, down, { tag, life, realm }]`. Under the rules a group may `storm` a tag or a kind of building, `post` itself on one, `wait` some seconds or `go` to a place.
- `cues` happen at a second of the fight: `fall` brings down a building, `rush` sends a group at the nearest enemy. `blaze` lets damaged buildings burn for so long before the shot begins.
- In `cues`, `{"at": 2.5, "loose": 0}` lets group 0 hold its arrows until second 2.5 and shoot together. `pour` on a group, `[second, tiles a second, line]`, makes it run straight through a gap and spread out behind that line; this is staged, not played by the rules.
- `field: [x, z, turn]` lays a shot on that place of the map, `clear` takes the trees away and `stumps: 0` their stumps. `ages: 1` gives every realm its last age, so horse archers shoot while they ride. `ride: [right, down]` sends a group that far, each man on his own line; `kneel` is the second until which a gunner kneels. Whether two realms are enemies goes by turns: vale, dune, japan and spain against fjord, jade, france and rome.
- Staged by hand, not by the rules: `keep: [forward, aside]` holds a man near his place in the ranks (`0`: he stands), `charge: [second, tiles a second, groups]` rides those groups down until pikes or the press stop the riders, `glide` keeps a group at a pace while it shoots. `lob` and `guns` on a shot are how far bows and hand guns reach; with `lob` arrows fly high. Gear is drawn in its true thickness in every shot but `game`.
- `game` shows the real game with its own screen, in one of its own ready battles (`Ab` Goldmere, `mb` Kingsford). `view` is where it looks: right and down from the place the battle opens with, and how much it shows.
- `card` is a line of text on black, from `SHOT.png`.
- `sun` is the side the sun stands on, 0 behind the army, and `up` its height in degrees.

The Skeld sail under a longship here, not under the rune of the game: far off, that rune on red could be taken for something it is not.

## Vienna 1683

```
python3 trailer/vienna.py                                                        writes vienna.json
node trailer/shoot.mjs film take w=1280 book=/full/path/trailer/vienna.json      all shots, or shots=gap,crush
python3 trailer/sound.py trailer/vienna.json SONG.mp3 film.wav
node trailer/cut.mjs take book=vienna.json sound=film.wav title=1.96 rise=.3 end=.35 dim=.3
```

The song is not in the project; a public film needs the right to use it.

- `path` on a group is `[[second, right, down], ...]`. `faces: [[second, degrees]]` turns men who stand, `skein` lets the arms of a body trail back like geese, `level` keeps pikes down on the march, `cheer` and `horn` are `[from, to]`, `elite: 2` is the rank of the game.
- `ram: [groups]` rides or runs those groups down, `reach` tiles before the man. `doom: [[from, to, share]]` lets some fall between two seconds: only for musket fire and for the dead who already lie there.
- `mix: [[realm, kind, share]]` puts other men among a body: here allied knights and riders with sabres among the hussars. `holds` keeps men on their ground: they strike at whoever comes and take no step. `pokes` makes riders come up, cut and race away again. `top` is the speed a horse may reach.
- Musketeers with `post: "wall"` each choose a foe and keep firing if the shot has `guns`, the tiles their shot carries.
- `land: "grand"` is the widest map. `hill: [crest, height, foot, half width]` raises the ground; men, the dead, smoke and dust stand on it. `battery` is how far the great guns reach.
- `cues`: `blow` is a mine under the walls with that tag, `hush` the same but long ago, `burst: [right, down, height, size]` a ball that strikes.
- In the book `cut` is the order, `use` the seconds of a shot that are kept, `heard` the sounds, `before` the quiet seconds ahead of the song, `rise` the seconds in which it swells in, `noflag` the realms that show no arms.
- `shoot.mjs check TAG` plays a fight without pictures, quickly.

## Before a film is called finished

Learned the slow way on Vienna 1683:

- Draw every scene as a wireframe and agree on who stands where, how far apart, and who knows what, before anything is filmed.
- Lay the scenes on the beats of the song first, then stage them to fit.
- Look at each scene as a row of large frames, not one good still. Men who float, slip between the riders or stand untouched show only there.
- `ram` must name every group the riders may hit. In the camp it named 3 of 46, and men stood unharmed in the charge.
- A reference film shows a mood. It is not a source for history, and not a plan to copy.
- After a repair, film the scene again and look at the same spot.

## Still weak

- Banners and cloth have jagged edges near the lens. Only the camera's movement is blurred, not that of arms and horses.
- The low sun shows the grain of painted shields as stripes.
- Vienna has the tall walls of the game, not the low bastions of 1683, and its men wear the Spanish dress of the game.

The film look is adapted from [threejs-cinematic-skill-for-agents](https://github.com/michaelheina/threejs-cinematic-skill-for-agents) by Michael Heina, MIT, see `LICENSE-cinematic-skill`.
