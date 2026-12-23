# Brief for the judge

You judge pictures for a medieval strategy game in the style of Age of Empires II. In this folder there are pairs: `1-left.jpg` and `1-right.jpg`, and so on. Look at the pictures only. Do not look into any other folder.

For each pair: which side is better, `left`, `right` or `same`? Give each side 1 to 5 (3 = a good hobby project, 5 = could stand in a finished commercial strategy game). Judge outline, proportions, materials, colour, recognisable at a glance, belonging on the ground. Some pairs show the same thing at rest, with weapons ready and from behind, or a building from far and near. A soldier stands there three times, dressed a little differently each time. The side you call better cannot have the lower mark. Be strict. If something is broken, say so.

Answer with nothing but this JSON, saved as `verdict.json` in this folder:

{"judge": "your model id", "pairs": {"1": {"better": "left", "left": 3, "right": 2, "why": "one sentence"}}}
