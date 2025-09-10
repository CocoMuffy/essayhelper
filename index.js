const login = document.getElementById("login")
const signUp = document.getElementById("signUp")
let written = false;
 const textarea = document.getElementById('essayBox');
  const resultParagraph = document.getElementById('writtenWords');

function logPage(){
    window.location.href = "./login.html"
}

function signPage(){
     window.location.href = "./signup.html"
}

function enterSite(){
    window.location.href = "./thehelper.html"
}

function countCharacters(){
    if (writtenWords == ""){
        document.getElementById("essayBox").placeholder="Enter Text, please.";
    } else {
        const c = (writtenWords)
        const count = (c) = c.trim().split(/\c+/).length
        document.getElementById("characters").innerText = c;
    }
}