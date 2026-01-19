let choise = document.querySelector(".choise")
let choises = document.querySelectorAll(".choises")
let srctext = document.querySelector(".text")
let draw = document.querySelector(".Draw")
let you = document.querySelector(".you")
let cup = document.querySelector(".cup")
let win = document.querySelector(".win")
let loss = document.querySelector(".loss")
let dwin = document.querySelector(".d-win")
let ddraw = document.querySelector(".d-drw")
let dloss = document.querySelector(".d-loss")





let userchoise = "";
function cupchoise()  {
     let choise = ["✊","✋","✌️"]
     let randomindex = Math.floor(Math.random() * 3);
      return choise[randomindex];
}
    
    
let playresultvalue = ""
let cupresultvalue = ""
let btntime = false;
choises.forEach((choises) => {
    choises.addEventListener("click",() =>{
    playresultvalue = choises.innerHTML
    you.innerHTML = playresultvalue;
    cupresultvalue = cupchoise()
    cup.innerHTML = cupresultvalue;
    srctextdisplay()
    
})
})

function srctextdisplay() {
    if(playresultvalue == cupresultvalue ){
        srctext.innerHTML = "Draw"
        srctext.style.backgroundColor = "blue"
        draw.textContent++ ;

        if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
     //  }
    }
    else if(playresultvalue == "✊" &&  cupresultvalue == "✌️" ){
        srctext.innerHTML = "you won"
        srctext.style.backgroundColor ="green";
        win.textContent++
             if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
    }

        
    }
    else if(playresultvalue == "✊" && cupresultvalue == "✋"){
        srctext.innerHTML = "you lose"
        srctext.style.backgroundColor = "red";
        loss.textContent++

                if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
        
        
     
    }
    else if ( playresultvalue == "✋" && cupresultvalue == "✊"){
        srctext.innerHTML = "you won"
        srctext.style.backgroundColor = "green";
         win.textContent++


                if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
     
    }
    else if (playresultvalue == "✋" && cupresultvalue == "✌️"){
        srctext.innerHTML = "you lose";
        srctext.style.backgroundColor ="red";
         loss.textContent++

                 if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
    
    }
    else if (playresultvalue == "✌️" && cupresultvalue == "✊"){
        srctext.innerHTML = "you lose"
        srctext.style.backgroundColor = "red"
         loss.textContent++
        
                 if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
    }
    else if(playresultvalue == "✌️" && cupresultvalue == "✋" ){
        srctext.innerHTML = "you won"
        srctext.style.backgroundColor ="green";
         win.textContent++

                 if( draw.innerHTML === "10"){
            draw.innerHTML = "0"
            win.innerHTML = "0"
            loss.innerHTML = "0"
        }
      else if( win.innerHTML === "10"){
        
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
      else if( loss.innerHTML === "10"){
        draw.innerHTML = "0"
        win.innerHTML = "0"
        loss.innerHTML = "0"
      }
    }
}   









