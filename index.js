const btn =document.getElementById("btn");
const birthday =document.getElementById("birthday");
const result =document.getElementById("result");

function CalCulateAge(){
    const birthdayV= birthday.value;
    if(birthdayV ===" "){
        alert("Please enter your birthday");
    }
    else {
        const age = getAge(birthdayV);
        result.innerHTML= age;
    }
} 

function getAge(birthdayV){
    const currDate = new Date();
    const currbirthday = new Date(birthdayV);
    let age =  currDate.getFullYear() - currbirthday.getFullYear();
    const month = currDate.getMonth() - currbirthday.getMonth();


    if(month<0 ||(month==0&&currDate.getDay()<currbirthday.getDay())){
        age--;
    }
    return age;
}

btn.addEventListener('click',CalCulateAge);