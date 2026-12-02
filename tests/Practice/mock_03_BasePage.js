//File 1: BasePage.js (Parent Class)

//Declare the Class: Create class BasePage (declare the class first, and export it at the very bottom
// using module.exports = BasePage so it works both locally and when imported).
//Constructor: Add constructor(url) and assign this.url = url.
//Getter: Add get browserName() that returns "Chromium".
//Method: Add openUrl() that prints "Navigating to: " + this.url.


class BasePage
{

    // Constructor: runs automatically when a new object is created
    constructor (url)
    {
    this.url = url
    }

    // Getter: accessed like a property (without parentheses)
    get browserName()
    {
    return "Chromium"
    }

    // Method: action belonging to the class
    openUrl()
    {
    console.log("Navigating to: " + this.url)
    }
}

    // Export at the very bottom (note the 's' in exports)
    module.exports = BasePage;