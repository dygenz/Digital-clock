let timeShow = document.querySelector("#time-show"); 
let amPm = document.querySelector("#amPm")
function clockTime() {
    // Create a new Date object containing current date and time
    let currentTime = new Date(); 
    let hours = currentTime.getHours(); 
    if (hours > 12) {
        hours = hours - 12 ; // to convert 24 hour to 12 hour format
        amPm.textContent = "PM"
    }  else {amPm.textContent ="AM"}
    if(hours == 12){
        amPm.textContent = "PM"
    }
    if(hours == 0){
        hours = 12;
        amPm.textContent ="AM"
    }
     if (hours < 10) {
        hours = "0" + hours; //display hour with two digit (03 instead of 3)
    }
    let minutes = currentTime.getMinutes();
    if (minutes < 10) {
        minutes = "0" + minutes;
    } 
    let seconds = currentTime.getSeconds();
    if (seconds < 10){
        seconds = "0" + seconds;
    }
   
    timeShow.textContent = `${hours}:${minutes}:${seconds}`
}
clockTime(); // to avoid 00:00:00 in when page loads
setInterval(clockTime , 1000) // refresh time every 1000ms / 1 sec