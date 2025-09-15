class hero {
    #health;

    constructor (name, health, attack) {
        this.name = name;
        this.#health = health;
        this.attack = attack;
    }

    gethealth() {
        return this.#health 
    }
}

const hero = new Hero("throfin", 100, 10);

console.log(hero.getHealth());