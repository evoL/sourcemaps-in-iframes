const world = 'world';

function goodbye(who: string = world): string {
  return `GOODBYE ${who}!`; // Served from :8080
}

console.log(goodbye());