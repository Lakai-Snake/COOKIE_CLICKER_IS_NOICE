let cookiebutton= document.getElementById("clickMe")
let cookiediv = document.getElementById ("cookie_display")
let simple = document.getElementById("gradient")

let cookies= 0;
function displayCookies(){
    cookiediv.innerHTML = "You got " + cookies + " cookies! (technically a rainbow flower but deal with it :P )";
    
}

cookiebutton.addEventListener("click", function(){
    cookies += 1
    displayCookies();
    
})

let colors=["#ff5c5c","#8df792","#8dd4f7","#f7e78d","white", "#c194e3", "#f5af5f"];
let randombutton = document.getElementById("random");
randombutton.addEventListener("click", function(){
let randomIndex = Math.floor(Math.random()*colors.length);
//console.log(randomIndex);
let randomColor= colors[randomIndex];
document.body.style.backgroundColor= randomColor;
})

let redbutton=document.getElementById("red");
redbutton.addEventListener("click",function(){
    document.body.style.backgroundColor= "#ff4545"
})

let gbutton=document.getElementById("green");
gbutton.addEventListener("click",function(){
    document.body.style.backgroundColor= "#5cff77"
})

let bbutton=document.getElementById("blue");
bbutton.addEventListener("click",function(){
    document.body.style.backgroundColor= "#87cefa"
})


// the random function returns a random number between 0-1//
// the floor functions rounds down like my math teacher most of the time to the largest interger which is less than or equal to the nearest interger//


// this is just the linear gradient function//

    simple.addEventListener("click",function(){
        if(cookies>=100){
            let rg1=["#ff5c5c","#8df792","#8dd4f7","#f7e78d","white", "#c194e3", "#f5af5f"];
            let rg1b= Math.floor(Math.random()*rg1.length);
            let rg2 =["#ff5c5c","#8df792","#8dd4f7","#f7e78d","white", "#c194e3", "#f5af5f"];
            let rg2b= Math.floor(Math.random()*rg2.length);
            if (rg1b!==rg2b){
                let firstclr = rg1[rg1b];
                let secondclr = rg2[rg2b];
                document.body.style.background= "linear-gradient(to right,"+firstclr+","+secondclr+")";
                    cookies=cookies-100 ;
                    displayCookies();    
            }
        }
    })


//FINISH THIS//