var numberOf = document.querySelectorAll(".drum").length;

for(i=0; i< numberOf ; i++){
 

document.querySelectorAll(".drum")[i].addEventListener("click" , function () {
    
    // this.style.color = "white";
    // var audio = new Audio("./sounds/kick-bass.mp3");
    // audio.play();

    var buttoninnerHTML = this.innerHTML;
     sound(buttoninnerHTML);
     buttonAnimation(buttoninnerHTML)
});
}

document.addEventListener("keydown", function(event) {
        sound(event.key);
        buttonAnimation(event.key);
    });

function sound(key){
    switch (key){
        case "w":
            var button1 = new Audio("./sounds/tom-1.mp3");
            button1.play();
            break;
        case "a":
            var button2 = new Audio("./sounds/tom-2.mp3");
            button2.play();
            break;
        case "s":
            var button3 = new Audio("./sounds/tom-3.mp3");
            button3.play();
            break;
        case "d":
            var button4 = new Audio("./sounds/tom-4.mp3");
            button4.play();
            break;
        case "j":
            var button5 = new Audio("./sounds/snare.mp3");
            button5.play();
            break;
        case "k":
            var button6 = new Audio("./sounds/crash.mp3");
            button6.play();
            break;
        case "l":
            var button7 = new Audio("./sounds/kick-bass.mp3");
            button7.play();
            break;
        default: console.log(buttoninnerHtml);
    }
}

function buttonAnimation(currentKey) {

  var newButton = document.querySelector("." + currentKey);

  newButton.classList.add("pressed");

  setTimeout(function() {
    newButton.classList.remove("pressed");
  }, 100);

}
