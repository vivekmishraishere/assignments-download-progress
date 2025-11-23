// let btn = document.querySelector('button')

// btn.addEventListener("click", function(){
//     let h1 = document.createElement('p');
//     h1.innerHTML = "Hello! Everyone"
//     console.log(h1);
// })



// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     let greet = document.createElement('h2');

//     greet.innerHTML = "Hey! Vivek, Welcome to JS!"
//     console.log(greet)

//     let main = document.querySelector('main');
//     main.appendChild(greet)
//     greet.style.color = 'White'

// })



// let btn = document.querySelector("button");
// let main = document.querySelector("main");

// btn.addEventListener("click", function(){
//     let div = document.createElement("div")

//     let x = Math.floor(Math.random()*100)
//     let y = Math.floor(Math.random()*100)

//     let c1 = Math.floor(Math.random()*256);
//     let c2 = Math.floor(Math.random()*256);
//     let c3 = Math.floor(Math.random()*256);


    
    
//     div.style.height = "20px";
//     div.style.width = "20px";
//     div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
//     div.style.position = "absolute";
//     div.style.left = x+"%";
//     div.style.top = y+"%";


   
//    main.appendChild(div)
// })









// let btn = document.querySelector("button");
// let main = document.querySelector("main");

// let arr = ["The only way to win is do your Best", "Don't try, Just do it!", "If you want to win everytime then make sure to think clearly", "Vivek Mishra is the only person who can Help you."]

// btn.addEventListener("click", function(){
//     let h1 = document.createElement("h1")
    

//     let ar = Math.floor(Math.random()*arr.length);
//     h1.innerHTML = arr[ar]

//     console.log(h1)

//     main.appendChild(h1)
    
    


// })



//Async JS with setTimeout, setInterval, clearInterval

// let btn = document.querySelector("button");
// let h1 = document.querySelector("h1");

// btn.addEventListener("click",function(){

// let arr = ["Vivek", "Harsh", "Nitish", "Prakash", "Rajesh", "Sonu"];
// let seq = Math.floor(Math.random()*arr.length)

//     h1.innerHTML = "Loading..."
//     setTimeout(function(){
//         h1.innerHTML = `This is ${arr[seq]}`
        
//     }, 500)
// })


// let a = 0;
// let int = setInterval(function(){
//     a++
//     console.log(a);
// },50)

// setTimeout(function(){

//     clearInterval(int)

// },5000)

let grow = 0;
let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let inner = document.querySelector(".inner")
let num = Math.floor(Math.random())



btn.addEventListener("click", function(){
    btn.style.pointerEvents = "none"
    let num = 30+ Math.floor(Math.random()*50)


    let progress = setInterval(function(){
        grow++
        h1.innerHTML = `${grow} %`
        inner.style.width = grow+ "%"
    },num)


    setTimeout(function(){
        clearInterval(progress);
        btn.innerHTML = "Downloaded"
        btn.style.opacity = 0.8;
    },num*100)

    console.log(`Congratulations! Your Song will be downloaded in ${num/10}seconds.`)
})