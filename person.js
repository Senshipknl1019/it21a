class Person{

    constructor(name,age,occupation){
        this.name = name;
        this.age = age;
        this.occupation = occupation;
    }

getName(){
    console.log(this.name);
}

    displayInfo(){
        console.log("Name: " + this.name);
         console.log("age: " + this.age);
         console.log("occupation: " + this.occupation);
         console.log("-----------------");
    }
}
const person1 = new Person ("tae",101, "shetsharon");
const person2 = new Person ("folken",19, "Maesherep");

person1.getName();
person1.displayInfo();
person2.getName();
person2.displayInfo();