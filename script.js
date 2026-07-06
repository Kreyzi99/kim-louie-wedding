/* =========================
   SCREEN NAVIGATION
========================= */

function go(page){

    document
    .querySelectorAll(".screen")
    .forEach(screen=>{
        screen.classList.remove("active");
    });


    document
    .getElementById("s" + page)
    .classList.add("active");

}



/* =========================
   GOOGLE SHEETS
========================= */

const SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbwZn7uwpf6ZTYMAtqBe5ULjCaJnDXlQblL8FE6vntAKVyNjK9PlfgxtvMbleingzFrRuQ/exec";



/* =========================
   GUEST ID
========================= */


const params =
new URLSearchParams(
window.location.search
);


const guestID =
params.get("id");




/* =========================
   CHECK IF RSVP DONE
========================= */


async function checkGuest(){

    if(!guestID){
        return;
    }


    try{

        const response =
        await fetch(
            SCRIPT_URL +
            "?id=" +
            guestID
        );


        const result =
        await response.text();



        if(result.trim()=="DONE"){


            // hide RSVP
            go(6)
            // const rsvp =
            // document.getElementById("s5");


            // if(rsvp){
            //     rsvp.style.display = "none";
            // }


            // open details after reload

            setTimeout(()=>{

                go(3);

            },100);


        }


    }catch(error){

        console.log(error);

        // if error, stay normal
        go(1);

    }

}


window.addEventListener("load", ()=>{

    checkGuest();

});





/* =========================
   MUSIC
========================= */


const music =
document.getElementById("bgMusic");


const musicBtn =
document.getElementById("musicBtn");



if(music && musicBtn){


musicBtn.addEventListener(
"click",
()=>{


    if(music.paused){


        music.play();


        musicBtn.innerHTML =
        "🔇 Stop";


    }else{


        music.pause();


        musicBtn.innerHTML =
        "🎵 Music";


    }


});


}





/* =========================
   COUNTDOWN
========================= */


const weddingDate =
new Date(
"June 29, 2026 00:00:00"
).getTime();




function updateCountdown(){


const countdown =
document.getElementById("countdown");


if(!countdown){
    return;
}



const now =
new Date().getTime();



const gap =
weddingDate - now;




if(gap <= 0){


    countdown.innerHTML =
    "Today is the Day ❤️";


    return;

}




const days =
Math.floor(
gap /
(1000*60*60*24)
);



const hours =
Math.floor(
(gap %
(1000*60*60*24))
/
(1000*60*60)
);



const mins =
Math.floor(
(gap %
(1000*60*60))
/
(1000*60)
);




countdown.innerHTML =
`${days}D ${hours}H ${mins}M`;

}



updateCountdown();

setInterval(
updateCountdown,
1000
);






/* =========================
   RSVP SUBMIT
========================= */


function submitRSVP(){



const name =
document
.getElementById("name")
.value;



const guests =
document
.getElementById("guests")
.value;



const message =
document
.getElementById("message")
.value;



const attendance =
document
.querySelector(
'input[name="attend"]:checked'
);




if(!guestID){

    alert(
    "Invalid guest link"
    );

    return;

}




if(name.trim()==""){


    alert(
    "Please enter your name"
    );


    return;

}




if(!attendance){


    alert(
    "Please select attendance"
    );


    return;

}





const data = {


    id:guestID,


    name:name,


    attend:
    attendance.value,


    guests:guests,


    message:message

};





fetch(
SCRIPT_URL,
{


method:"POST",


mode:"no-cors",


headers:{


"Content-Type":
"text/plain"

},


body:
JSON.stringify(data)


})



.then(()=>{


    alert(
    "RSVP Submitted ❤️"
    );


    go(6);


})



.catch(error=>{


    console.log(error);


    alert(
    "Unable to submit RSVP"
    );


});



}






/* =========================
   MAX 2 GUESTS
========================= */


const guestInput =
document.getElementById("guests");



if(guestInput){


guestInput.addEventListener(
"input",
()=>{


if(guestInput.value > 2){

    guestInput.value = 2;

}


if(guestInput.value < 1){

    guestInput.value = 1;

}


});


}