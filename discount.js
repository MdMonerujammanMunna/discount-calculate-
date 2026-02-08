function newPrice(currentPrice, discount) {
    if (typeof currentPrice == "number" && typeof discount == "number" && discount <= 100 && discount >= 0) {
        let discountMoney = currentPrice * (discount / 100)
        let total = currentPrice - discountMoney;
        return total.toFixed(3)
    }
    else { return "Invalid" }

}
let call = newPrice(1500, 1)
console.log(call)





