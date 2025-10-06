const world = 'world';

function hello(who: string = world): string {
  return `Hello ${who}!`; // Served from :8081
}

console.log(hello());