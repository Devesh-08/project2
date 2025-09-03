console.log('hello');
//api=>https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json
 //function for append currecies to list
    async function loadCurrencies(){
        const response=await fetch(`https://open.er-api.com/v6/latest/USD`)
        const data= await response.json();

        const Curr=Object.keys(data.rates)
        Curr.forEach((currency)=>{
            let option1=document.createElement("option");
            option1.value=currency;
            option1.textContent=currency;
            document.getElementById("S").appendChild(option1);
            // document.getElementById("S").innerHTML=innerHTML+option1

            let option2=document.createElement("option")
            option2.value=currency;
            option2.textContent=currency;
            document.getElementById("S1").appendChild(option2);
        });
        //set Default
        document.getElementById("S").value="USD"
        document.getElementById("S1").value="INR"
    }

    document.querySelector(".btn1").addEventListener("click",async()=>{
    const amount =document.querySelector(".in").value;
    const FromCurrency=document.getElementById("S").value;//select value
    const toCurrency=document.getElementById("S1").value;

    if(amount==0 || amount <=0){
        alert("please enter a valid amount")
        return;
    }
    //fetch exchange rates
    const response=await fetch(`https://open.er-api.com/v6/latest/${FromCurrency}`)
    const data=await response.json()
    console.log(data);

    const rate=data.rates[toCurrency]
    const result=(amount*rate).toFixed(2);

    document.querySelector(".in1").value=result;
})
   //swap method
    document.querySelector(".btn").addEventListener("click",()=>{
        const FromCurrency=document.getElementById("S")
        const toCurrency=document.getElementById("S1")
        let temp=FromCurrency.value;
        FromCurrency.value=toCurrency.value;
        toCurrency.value=temp;
    })
loadCurrencies()
