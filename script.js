const locomotiveScroll = new LocomotiveScroll();
let page = document.querySelector(".page")
let overlay = document.querySelector(".overlay")
// let btn = document.querySelector(".btn")
let menu = document.querySelector(".c")
let video = document.querySelector(".video");
let page2 = document.querySelector(".o1")
let dot = document.querySelector(".dot")
let flag = false
let page3 = document.querySelector(".text")
let dot1 = document.querySelector(".dot1")
let page4 = document.querySelector(".projects")
let dot2 = document.querySelector(".dot2") 
let pro = document.querySelector(".pi")
let page5 = document.querySelector(".boxes")
let box1 = document.querySelector(".full1")
let box2 = document.querySelector(".full2")
let box3 = document.querySelector(".full3")
let box4 = document.querySelector(".full4")
let dot3 = document.querySelector(".dot3")
let m1 = document.querySelector(".m1")
let m2 = document.querySelector(".m2")
let m3 = document.querySelector(".m3")
let m4 = document.querySelector(".m4")
let b1 = document.querySelector(".box1")
let b2 = document.querySelector(".box2")
let b3 = document.querySelector(".box3")
let b4 = document.querySelector(".box4")
let imgs = document.querySelectorAll(".overimg")
let text = document.querySelector(".ul1")
let imgs1 = document.querySelectorAll(".home_intro_image")
let text1 = document.querySelector(".ul2")
let w =document.querySelectorAll(".w")
let wv = document.querySelectorAll(".wv")
let ew = document.querySelectorAll(".ew")

let btn = document.querySelector(".btn")
let main = document.querySelector(".over")

let btn1 = document.querySelector(".btn1")
let page6 = document.querySelector(".page6")

menu.addEventListener("mouseover",()=>{
    menu.innerHTML="OPEN"
})
menu.addEventListener("mouseout",()=>{
    menu.innerHTML="MENU"
})
menu.addEventListener("click",()=>{
    if(!flag){ 
    overlay.style.transform = "rotate(0deg)"
    overlay.style.left = "0%"
    overlay.style.top = "0%"
    overlay.style.bottom = "0%"
    overlay.style.right = "0%"
    flag=true
    menu.innerHTML = "CLOSE"
    video.style.display = "none"
    }
    else{
    overlay.style.transform = "rotate(0deg)" 
    overlay.style.left = "0%"
    overlay.style.top = "-100%"
    flag=false
    menu.innerHTML = "MENU"
    video.style.display = "block"
    }
})
page.addEventListener("mousemove",(anjali)=>{
   video.style.visibility = "visible"
   video.style.left = anjali.x +"px"
   video.style.top = anjali.y +"px"
   // btn.style.visibility = "hidden"
})
// page.addEventListener("mouseout",()=>{
//       btn.style.visibility = "visible"
// })
main.addEventListener("mousemove",(pi)=>{
   btn.style.left = pi.x + "px"
   btn.style.top = pi.y +"px"
})
page2.addEventListener("mousemove",(mahi)=>{
   btn.style.left = mahi.x +"px"
   btn.style.top = mahi.y +"px"
})
page3.addEventListener("mousemove",(mahi)=>{
   dot1.style.left = mahi.x +"px"
   dot1.style.top = mahi.y +"px"
})
page4.addEventListener("mousemove",(mahi)=>{
   dot2.style.left = mahi.x +"px"
   dot2.style.top = mahi.y +"px"
})
pro.addEventListener("mousemove",(mahi)=>{
   dot2.innerHTML = "PORTFOLIO"
   dot2.style.left = mahi.x +"px"
   dot2.style.top = mahi.y +"px"
   dot2.style.fontSize = "20px"
   dot2.style.padding = "10px 10px"
   dot2.style.color = "white"
   dot2.style.fontFamily = "verdana, sans-serif"
   dot2.style.fontWeight = "700"
   dot2.style.height = "50px"
    dot2.style.width = "150px"
    dot2.style.borderRadius = "13px"
})
pro.addEventListener("mouseout",(mahi)=>{
   dot2.innerHTML = ""
   dot2.style.left = mahi.x +"px"
   dot2.style.top = mahi.y +"px"
    dot2.style.height = "20px"
    dot2.style.width = "20px"
    dot2.style.borderRadius = "10px"

})
page5.addEventListener("mouseover",(mahi)=>{
     dot3.style.left = mahi.x +"px"
   dot3.style.top = mahi.y +"px"
})
box1.addEventListener("mouseover",(mahi)=>{
     dot3.style.left = mahi.x +"px"
   dot3.style.top = mahi.y +"px"
   m1.style.opacity = "1"
   dot3.innerHTML = "MATERIA"
   dot3.style.fontSize = "24px"
    dot3.style.height = "50px"
    dot3.style.width = "150px"
   dot3.style.borderRadius = "10px"
   dot3.style.padding = "10px 10px"
   dot3.style.color = "white"
   dot3.style.fontFamily = "verdana, sans-serif"
   dot3.style.fontWeight = "700"
   b1.style.height="99%"
   b1.style.width="99%"

})
box1.addEventListener("mouseout",(mahi)=>{
   m1.style.opacity = "0"
    dot3.innerHTML = ""
    dot3.style.height = "20px"
    dot3.style.width = "20px"
    dot3.style.borderRadius = "10px"
     b1.style.height="100%"
   b1.style.width="100%"
})
box2.addEventListener("mouseover",(mahi)=>{
     dot3.style.left = mahi.x +"px"
   dot3.style.top = mahi.y +"px"
   m2.style.opacity = "1"
    dot3.innerHTML = "CHANCE"
   dot3.style.fontSize = "24px"
    dot3.style.height = "50px"
    dot3.style.width = "130px"
   dot3.style.borderRadius = "10px"
   dot3.style.padding = "10px 10px"
   dot3.style.color = "white"
   dot3.style.fontFamily = "verdana, sans-serif"
   dot3.style.fontWeight = "700"
   b2.style.height="99%"
   b2.style.width="99%"

})
box2.addEventListener("mouseout",(mahi)=>{
   m2.style.opacity = "0"
    dot3.innerHTML = ""
    dot3.style.height = "20px"
    dot3.style.width = "20px"
    dot3.style.borderRadius = "10px"
    b2.style.height="100%"
   b2.style.width="100%"
})
box3.addEventListener("mouseover",(mahi)=>{
     dot3.style.left = mahi.x +"px"
   dot3.style.top = mahi.y +"px"
   m3.style.opacity = "1"
    dot3.innerHTML = "SILVER"
   dot3.style.fontSize = "24px"
    dot3.style.height = "50px"
    dot3.style.width = "120px"
   dot3.style.borderRadius = "10px"
   dot3.style.padding = "10px 10px"
   dot3.style.color = "white"
   dot3.style.fontFamily = "verdana, sans-serif"
   dot3.style.fontWeight = "700"
   b3.style.height="99%"
   b3.style.width="99%"

})
box3.addEventListener("mouseout",(mahi)=>{
   m3.style.opacity = "0"
    dot3.innerHTML = ""
    dot3.style.height = "20px"
    dot3.style.width = "20px"
    dot3.style.borderRadius = "10px"
    b3.style.height="100%"
   b3.style.width="100%"
})
box4.addEventListener("mouseover",(mahi)=>{
     dot3.style.left = mahi.x +"px"
   dot3.style.top = mahi.y +"px"
   m4.style.opacity = "1"
    dot3.innerHTML = "INTRAMUROS"
   dot3.style.fontSize = "24px"
    dot3.style.height = "50px"
    dot3.style.width = "204px"
   dot3.style.borderRadius = "10px"
   dot3.style.padding = "10px 10px"
   dot3.style.color = "white"
   dot3.style.fontFamily = "verdana, sans-serif"
   dot3.style.fontWeight = "700"
   b4.style.height="99%"
   b4.style.width="99%"

})
box4.addEventListener("mouseout",(mahi)=>{
   m4.style.opacity = "0"
    dot3.innerHTML = ""
    dot3.style.height = "20px"
    dot3.style.width = "20px"
    dot3.style.borderRadius = "10px"
    b4.style.height="100%"
   b4.style.width="100%"
})

//page3
let interval;
let index = 0;
text.addEventListener("mouseenter",()=>{
  interval = setInterval(()=>{
   imgs.forEach(x=>{
      x.style.bottom = "-100%"
      x.style.opacity = "0"
      
   })
   imgs[index].style.bottom = "0%"
   imgs[index].style.opacity = "1"
   index++;
   if(index == imgs.length){
      index = 0;
   }
  },650)
})
text.addEventListener("mouseout",()=>{
   clearInterval(interval)
   imgs.forEach(x=>{
      x.style.opacity = "0"
   })
})

let interval1;
let index1 = 0;
text1.addEventListener("mouseenter",()=>{
  interval1 = setInterval(()=>{
   imgs1.forEach(x=>{
      x.style.bottom = "-100%"
      x.style.opacity = "0"
      
   })
   imgs1[index1].style.bottom = "0%"
   imgs1[index1].style.opacity = "1"
   index1++;
   if(index1 == imgs1.length){
      index1 = 0;
   }
  },650)
})
text1.addEventListener("mouseout",()=>{
   clearInterval(interval1)
   imgs1.forEach(x=>{
      x.style.opacity = "0"
   })
})

//page6

w.forEach((word)=>{
   word.addEventListener("mouseover",()=>{
      let idx = 0
      w.forEach((oword)=>{
         if(oword == word){
            wv[idx].style.height = "300%"
             wv[idx].style.opacity = "1"
             ew[idx].style.opacity = '1'
         }
         if(oword != word){
            oword.style.color = "grey"
         } 
         idx++;
      });
   });
   word.addEventListener("mouseout",()=>{
       let idx = 0
       w.forEach((oword)=>{
            oword.style.color = "black"
             wv[idx].style.opacity = "0"
              wv[idx].style.height = "0%"
              ew[idx].style.opacity = '0'
             idx++
         });
   });
});

page6.addEventListener("mouseover",(pi)=>{
 btn1.style.left = pi.x + "px"
 btn1.style.top = pi.y +"px"
})