let number = document.getElementById("number")
let Pin = document.getElementById("Pin")
let loginBtn = document.getElementById("loginBtn")
let erroralert = document.getElementById("erroralert")
let successAlert = document.getElementById("successAlert")
let loginSceen = document.getElementById("loginSceen")
let Wlcsceen = document.getElementById("Wlcsceen")


loginBtn.addEventListener("click",()=>{
if(number.value=="1234" &&Pin.value==2345){
    successAlert.style.display="block";
    loginSceen.style.display="none";
    Wlcsceen.style.display="block";
    
}
else if (number.value=="" || Pin.value==""){
        erroralert.style.display ="block";
    }
else {
    erroralert.style.display ="block";
}
});