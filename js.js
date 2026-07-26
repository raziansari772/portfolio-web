const btn = document.querySelector("#btn");
const themebtn = document.querySelector("#themebtn");
const btns = document.querySelector("#btns");


btn.addEventListener("click", function(){

     alert("THANK YOU ! FOR VISITED MY PORTFOLIO");

});

themebtn.addEventListener("click", function(){

    document.body.classList.toggle("light");

});

btns.addEventListener("click", function(){

    alert("THANK YOU ! I CONTACT WILL DO IT LATER.")
})