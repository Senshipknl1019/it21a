class person {
    constructor(name,age,occupation){
        this.name = name;
        this.age = age;
        this.occupation = occupation;
    }

     get name(){
        returnthis.name;
     }



    displayinfo(){
        console.log("name: " + yjis.name);
        console.log("age: " + yjis.age);
        console.log("occupation: " + yjis.occupation);
        console.log("------------------");
    }

}

const person1 = new person("Coco MArtin",24,"masahistan");

person1.getName();
person1.displayInfo();