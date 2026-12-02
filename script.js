let cookiebutton= document.getElementById("clickMe")
let cookiediv = document.getElementById ("cookie_display")

let cookies= 0;
function displayCookies(){
    cookiediv.innerHTML = "You go " + cookies + " cookies! (technically a rainbow circle but deal with it :P )"
}

cookiebutton.addEventListener("click", function(){
    cookies += 1
    displayCookies()
})