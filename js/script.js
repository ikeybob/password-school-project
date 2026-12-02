
function redirect(){
  //this is a function to take the user to a different page based on their selection
  let form_choice = document.querySelector("input[name='password_option']:checked") 
  // ^ this is taking the value from the users choice in the html form
  if (form_choice.value == "check"){
    window.location.href = "html/checker.html"
  }
  if (form_choice.value == "generate"){
    window.location.href = "html/generator.html"
  }
  if (form_choice.value == "quit"){
    //decide on function of quit
  }
  //error handling
}
function back(){
  //function to take user back to index
  window.location.href = "../index.html"
}

function passwordValid(p) {
  //creating function to check validity of password
 
  let all = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!$%^&*()-_=+"
    let check = false
    let allArray = []  
      for (i=0;i<all.length;i++) {
        allArray.push(all[i])
      }
    let passwordLetters = []
      for (i=0;i<p.length;i++) {
        passwordLetters.push(p[i])
      }
  //array of valid characters + array of the password entered created
  if (p.length>=8 && p.length <= 24){
    //initial check of valid length
    for (i=0;i<p.length;i++){
      for (n=0;n<allArray.length;n++) {
        //this checks every password character against every valid character to see if there is a match
        if(p[i] == allArray[n]){
          check = true
          }
      }
      if(check == false) {
        
        return "beans"
        return
      }
      check = false
      //this resets the check for each character
      }
  }
  else{
    //this triggers if length is invalid
    check = false
    return "beans"

  }
}

function passwordStrength() {
  let allUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let allLower = "abcdefghijklmnopqrstuvwxyz"
  let allDigit = "0123456789"
  let allSpecial = "!$%^&*()-_=+"
  let password1 = document.getElementById('passwordStrengthCheck').value
  let points = 0
  let Up = false
  let Lo = false
  let Di = false
  let Sp = false
  for(i=0;i<password1.length;i++){
    for(n=0;n<allUpper.length;n++){

      if(password1[i] == allUpper[n]){        
        Up = true
      }}}
  if(Up==true){points = points+5}
  
  for(i=0;i<password1.length;i++){
    for(n=0;n<allLower.length;n++){

      if(password1[i] == allLower[n]){
        Lo = true
      }}}
  if(Lo==true){points = points+5}
  
  for(i=0;i<password1.length;i++){
    for(n=0;n<allDigit.length;n++){

      if(password1[i] == allDigit[n]){
        Di = true
      }}}
  if(Di==true){points = points+5}
  
  for(i=0;i<password1.length;i++){
    for(n=0;n<allSpecial.length;n++){

      if(password1[i] == allSpecial[n]){
        Sp = true
      }}}
  if(Sp==true){points = points+5}
  if(Up == true && Lo == true && Di == true && Sp == true){points = points + 10}
  if(Di==false && Sp== false){points = points-5}
  if(Up==false && Sp== false && Lo== false){points = points-5}
  if(Up==false && Di== false && Lo== false){points = points-5}

  let password2 = password1.toLowerCase()
  let topRow = "qwertyuiop"
  let middleRow = "asdfghjkl"
  let bottomRow = "zxcvbnm"
  
  for (let i = 0; i < password2.length; i++) {

    let row = ""
    for (let n = 0; n < 3; n++) {
        if ([topRow, middleRow, bottomRow][n].includes(password2[i])) {
            row = [topRow, middleRow, bottomRow][n]
        }
    }
    if (row !== "") {
      //i let ai help with this a bit as i was struggling alot. only place in the program i needed it though thankfully
        let start = row.indexOf(password2[i])
        let next = row.indexOf(password2[i+1])
        let direction = 0
        if (next === start + 1) {
            direction = 1        }
        else if (next === start - 1) {
            direction = -1        }
        if (direction !== 0) {
            let count = 1
            while (
                i + count < password2.length &&
                row.indexOf(password2[i+count]) === start + (direction * count)
            ) {
                count++}
            if (count >= 3) {
                points -= (count - 2) * 5
                i += count - 1}}}
  }
  if(points>20){
    alert("Password strength = STRONG\n \nPoints:"+points)
  }
  if(points>0 && points<=20){
    alert("Password strength = Medium\n \nPoints:"+points)
  }
  if(points<=0){
    alert("Password strength = weak\n \nPoints: "+points)
  }
  }

function daBUTTON(p){
  if(passwordValid(p) == "beans"){
    alert("Invalid. Password must only contain authorized characters and be 8 - 24 characters in length")
  }
  else{
    passwordStrength()
  }
}
