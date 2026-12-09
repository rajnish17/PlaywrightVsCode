// Day 2 Mock Practice: Strings & Objects

const uiBanner = "  Payment Successful | TxnID: #TXN-88412 | Paid: Rs. 2499  ";

//1. Clean & Split: Remove the outer blank spaces from uiBanner and 
// split it by "|" into an array called parts

const parts = (uiBanner.trim().split("|"))
console.log("parts :" , parts)

//2. Extract Clean Values:
//From the TxnID piece, extract only "TXN-88412" (no spaces, no TxnID:, no #) 
// and store it in transactionId.

const parts1 = parts[1].trim().split("#")
const transactionId = parts1[1]
console.log("transactionId : ", transactionId)

//3. From the Paid piece, extract "2499", convert it from a string into a number (2499), 
// and store it in paidAmount.

const parts2 = parts[2].split(".")
const parts3 = parts2[1].trim()
const paidAmount = parseInt(parts3)
console.log("paidAmount :", paidAmount)


//4. Create & Mutate an Object:
//Create an object paymentRecord with keys id (set to transactionId) and amount (set to paidAmount).
// Add a new property status with the value "Verified".

let paymentRecord = 
{
    id : transactionId,
    amount : paidAmount,
}
paymentRecord.status = 'Verified'
console.log("paymentRecord :", paymentRecord)

//Iterate: Use a for...in loop to print every key and value in paymentRecord (id : TXN-88412, etc.).

for(let key in paymentRecord)
{
    console.log(key + " : " + paymentRecord[key])
}