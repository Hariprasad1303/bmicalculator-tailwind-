function calcBMI(){

    //acessing the input values and result section
    const name=document.getElementById("name").value;
    const age=document.getElementById("age").value;
    const height=document.getElementById("height").value;
    const weight=document.getElementById("weight").value;
    const pname=document.getElementById("patname");
    const page=document.getElementById("patage");
    const value=document.getElementById("resultValue");
    const categ=document.getElementById("resultCategory");

    //validate the input
    if( name==="" || age === ""||height===""||weight===""){
        alert("Please Enter all the details");
    }

    if(isNaN(height)||isNaN(weight)||height<=0||weight<=0||age<=0){
        alert("Please Enter the valid details");
    }

    //bmi calculation
    const heightInmeter=height/100;
    const bmi=(weight/(heightInmeter**2)).toFixed(2);

    let category;
    if(bmi<18.5){
        category="Under Weight"
    }
    else if(bmi>=18.5 && bmi<=24.9){
        category="Normal weight";
    }
    else if(bmi>=25 && bmi<=29.9){
        category="Over Weight"
    }
    else{
        category="Obese";
    }

    //result.display
    pname.innerHTML=`The NAME is ${name}`;
    page.innerHTML=`The AGE is ${age}`;
    value.innerHTML=`The BMI is ${bmi}`;
    categ.innerHTML=`The CATEGORY IS ${category}`

}