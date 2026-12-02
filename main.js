const sketch = require("./sketch");

function loop(world) {
  while (sketch.running()) {
    sketch.draw(world);
    sketch.update(world);
    world.cf++;
  }
}

function main() {
  const world = sketch.setup();
  world.cf = 0;
  loop(world);
  sketch.teardown();
}

main();
