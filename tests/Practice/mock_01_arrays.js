// Day 1 Mock Test: E-Commerce Cart & Price Filtering

const prices = [120,450,80,900,310]

//Filter (.filter()): Create a new array eligiblePrices containing only items 
// costing more than 200 (expected: [450, 900, 310]).

const eligiblePrices = prices.filter(price => price >200);
console.log (eligiblePrices)



// Transform (.map()): Apply a 10% discount to each item in eligiblePrices and store the results 
// in discountedPrices (hint: multiply each price by 0.9 $\rightarrow$ expected: [405, 810, 279]).

const discountedPrices = eligiblePrices.map(price => price * 0.9)
console.log(discountedPrices)


// Accumulate (.reduce()): Calculate the final total of discountedPrices and store it in 
// cartTotal (expected: 1494).

const cartTotal = discountedPrices.reduce ((sum, price) => sum + price, 0)
console.log(cartTotal)


// Loop Verification (for loop + if/else): Loop through the original prices array and print 
// "Expensive: [price]" if a price is > 500, otherwise print "Affordable: [price]".

for (let i = 0; i< prices.length; i++)
{
    if (prices[i]>500)
    {
        console.log ("Expensive : " + prices[i])
    }

    else
    {
        console.log("Affordable :" + prices[i] )
    }
}

// Practice

const testDurations = [5, 18, 42, 11, 30, 60];

// 1. Filter: Keep only slow tests taking MORE than 15 seconds

const filterTestDurations = testDurations.filter (testduration => testduration>15)
console.log(filterTestDurations)

// 2. Map: Convert those slow test durations from seconds to milliseconds (multiply by 1000)

const mapTestDurations = filterTestDurations.map (slowTest => slowTest * 1000)
console.log(mapTestDurations)

// 3. Reduce: Find the total milliseconds of all slow tests combined

const reduceTestDurations = mapTestDurations.reduce ((sum, duration) => sum + duration, 0)
console.log (reduceTestDurations)