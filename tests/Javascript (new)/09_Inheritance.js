// Inheritance is the main piller of the object oriented programming
// One class can inherit/acquire the properties, Menthods of another class
// The class which inherits the properties of other is known as subclass (derived class, child class)
// The class whose properties are inherited is known as superclass

const Person = require ("./08_Class")
class Pet extends Person

{

    get location()
    {
        return "Redcross"
    }

    constructor(firstName, lastName)
    {
        //call parent cosntructor
        super(firstName,lastName)
    }
}

let pet = new Pet("Rambo","Rocky")
pet.fullName()
console.log(pet.location)