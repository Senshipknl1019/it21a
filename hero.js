class Hero {
    #health;

    constructor(name, health, attack) {
        this.name = name;
        this.#health = health;
        this._attack = attack;
        this.items = [];
    }

    get health() {
        return this.#health;
    }

    get nameOnly() {
        return this.name;
    }

    get attack() {
        return this._attack;
    }

    getStats() {
        console.log("Name: " + this.name);
        console.log("Health: " + this.#health);
        console.log("Attack: " + this._attack);
    }

    addItem(item) {
        this.items.push(item);
    }

    totalAttack() {
        return this._attack + this.items.reduce((sum, i) => sum + i.bonusAttack, 0);
    }
}

class Thorin extends Hero {
    useAbility() {
        console.log(`${this.name} uses Pawir strike`);
    }
}

class Item {
    constructor(name, bonusAttack) {
        this.name = name;
        this.bonusAttack = bonusAttack;
    }
}

/*
class Gandalf extends Hero {
    constructor(name, health, attack, mana) {
        super(name, health, attack);
        this.mana = mana;
    }

    useAbility() {
        console.log(`${this.name} cast payirbol`);
    }
}
*/

const sword = new Item("Sword", 5);
const thorin = new Thorin("Thorin", 100, 10);

console.log(thorin.totalAttack());
thorin.addItem(sword);
console.log(thorin.totalAttack());
thorin.addItem(sword);
console.log(thorin.totalAttack());
thorin.addItem(sword);
console.log(thorin.totalAttack());

/*
// const staff = new Item("Staff", 5);
// const gandalf = new Gandalf("Gandalf", 80, 8, 50);

// console.log(gandalf.nameOnly);
// console.log(gandalf.attack);

// gandalf.addItem(staff);
// console.log(gandalf.totalAttack());

// gandalf.useAbility();
// gandalf.getStats();
*/
