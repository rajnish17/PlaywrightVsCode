//File 2: LoginPage.js

//Import BasePage using require('./BasePage').
//Create a subclass LoginPage extends BasePage.
//Add a constructor(url, username) that calls super(url) and sets this.username = username.
//Add a method login() that prints "Logging in as " + this.username + " on " + this.browserName.
//Create an instance const loginPage = new LoginPage("[https://app.example.com]
// (https://app.example.com)", "Rajneesh"); and call both loginPage.openUrl() and loginPage.login().


// 1. Import the parent class from BasePage.js
const BasePage = require('./mock_03_BasePage');

// 2. Extend BasePage so LoginPage inherits openUrl() and browserName
class LoginPage extends BasePage {

    // 3. Constructor catches both url and username
    constructor(url, username) {
        super(url);                  // Sends 'url' up to BasePage's constructor (MANDATORY first line)
        this.username = username;    // Saves 'username' on this LoginPage object
    }

    // 4. Child method using both its own property (this.username) and inherited getter (this.browserName)
    login() {
        console.log("Logging in as " + this.username + " on " + this.browserName);
    }
}

// 5. Create an instance and run both parent and child methods
const loginPage = new LoginPage("https://app.example.com", "Rajneesh");
loginPage.openUrl();   // Inherited from BasePage
loginPage.login();     // Defined in LoginPage

console.log ("**********************************************")

//Practice
// 1. Import the parent class from BasePage.js
//const BasePage = require('./mock_03_BasePage')

class DashboardPage extends BasePage
{
    constructor(url, role)
    {
        super(url);
        this.role = role;
    }


    checkAccess()
    {
        console.log("Checking " + this.role + " access on " + this.url)
    }
}

const dashboard = new DashboardPage("https://app.example.com/home", "Admin");
dashboard.openUrl()
dashboard.checkAccess()