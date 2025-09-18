class Hero {
    #health;

    constructor(name, health, attack) {
        this.name = name;
        this.#health = health;
        this.attack = attack;
    }

    gethealth() {
        return this.#health;
    }
    getStats(){

        console.log("Name: " + this.name);
        console.log("health: "+ this.#health);
        console.log("attack: "+ this.attack)
    }
}

class thorin extends Hero {

    useAbility() {
        console.log(`${this.name} uses Pawir strike`);
    }
}

class gandalf extends Hero{
    constructor(name, health, attack, mana){
        super(name,health,attack);
        this.mana = mana;
    }
    useAbility(){
        console.log(`${this.name} cast payirbol`);
    }
}
class item{
    constructor(name,bonusAttack){
        this.name + name;
        this.bonusattack = this.bonusattack;
    }
}

const sword = new item("sword", );
const staff = new item("staff", 5);

const thorin = new Warrior("thorin", 100, 10);
//warrior.useAbility();  
warrior.getStats();



const gandalf = new Mage("gandalf", 80, 8, 50);
//mage.useAbility(); 
mage.getStats(); 

function performAbility(hero){
    console.log("\n");
    hero.useAbility();
}
performAbility(thorin);
performAbility(Gandalf);