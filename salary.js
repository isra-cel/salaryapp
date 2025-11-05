let total = 0


function setSalary()
{
    let salary = document.getElementById("salaryInput").value

    document.getElementById("totalSalary").innerHTML=salary

    if (salary === "")
    {
        window.alert("please enter salary")
        return
    }

    document.getElementById("salaryInput").value=""
}

function addExpense()
{
    let expenseName = document.getElementById("expenseName").value
    let expenseAmount = document.getElementById("expenseAmount").value
    let ul = document.getElementById("expenseList")
    
    let list = document.createElement("li")



    if (expenseName === "" || expenseAmount === "")
    {
        window.alert("Please enter expense and cost")
        return
    }
    
    document.getElementById("expenseName").value=""
    document.getElementById("expenseAmount").value=""

    list.textContent=`${expenseName} $${expenseAmount}`
    ul.appendChild(list)


    
    total += parseFloat(expenseAmount)

    document.getElementById("totalExpenses").innerHTML=total.toFixed(2)


}