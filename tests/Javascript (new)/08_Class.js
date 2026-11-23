class Person // By using class we can use one common entity for different objects

{
    age = 33
    // location = "India"           // One method

    get location()                  // Another method
    {
        return "india"
    }
    // Constructor is a method which executes by default when you execute the class
    constructor(firstName,lastName)  // firstName, lastName are instance variables which are defined inside constructor
    {

        this.firstName = firstName;
        this.lastName = lastName;

    }

    fullName ()                     // We call this methods in class
        {
            console.log(this.firstName+this.lastName)
        }
}

module.exports = Person; //export is used when method from one file to use in another file

let person = new Person("Rajnish", "Thakur")
let person1 = new Person("Paul","Walker")
console.log(person.age)
console.log(person.location)   // () not required as its get property
person.fullName()
person1.fullName()