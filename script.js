const questions = {

python:[
"What is Python?",
"What is List in Python?",
"What is Tuple?",
"What is Dictionary?",
"What is Lambda Function?"
],

java:[
"What is OOP?",
"What is Inheritance?",
"What is Polymorphism?",
"What is Exception Handling?",
"What is JVM?"
],

web:[
"What is HTML?",
"What is CSS?",
"What is JavaScript?",
"What is Flexbox?",
"What is Responsive Design?"
],

dataanalyst:[
"What is Data Analysis?",
"What is SQL?",
"What is Data Visualization?",
"What is Power BI?",
"What is Excel Pivot Table?"
],

cybersecurity:[
"What is Cyber Security?",
"What is Phishing?",
"What is Malware?",
"What is Firewall?",
"What is Encryption?"
]

};

let candidateName = "";
let currentQuestion = 0;

let communicationTotal = 0;
let technicalTotal = 0;
let pronunciationTotal = 0;

let timer;
let timeLeft = 30;
let recognition;

function shuffleArray(arr){

for(let i = arr.length - 1; i > 0; i--){

const j =
Math.floor(Math.random() * (i + 1));

[arr[i], arr[j]] =
[arr[j], arr[i]];

}

}

function startInterview(){

candidateName =
document.getElementById("candidateName").value;

if(candidateName.trim() === ""){

alert("Please enter your name");

return;

}

const role =
document.getElementById("role").value;

shuffleArray(questions[role]);

currentQuestion = 0;

communicationTotal = 0;
technicalTotal = 0;
pronunciationTotal = 0;

document.getElementById("welcomeScreen")
.style.display = "none";

document.getElementById("interviewSection")
.style.display = "block";

loadQuestion();

}

function loadQuestion(){

const role =
document.getElementById("role").value;

document.getElementById("question").innerHTML =
questions[role][currentQuestion];

document.getElementById("progress").innerHTML =
`Question ${currentQuestion + 1} of 5`;

startVoice();
startTimer();

}

function startTimer(){

clearInterval(timer);

timeLeft = 30;

document.getElementById("timer").innerHTML =
timeLeft;

document.querySelector(".timer-box")
.classList.remove("timer-danger");

timer = setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerHTML =
timeLeft;

if(timeLeft <= 5){

document.querySelector(".timer-box")
.classList.add("timer-danger");

}

if(timeLeft <= 0){

clearInterval(timer);

if(recognition){
recognition.stop();
}

document.getElementById("question").innerHTML =
"🚨 Time's Up! Moving to Next Question...";

setTimeout(()=>{

nextQuestion();

},1500);

}

},1000);

}

function submitAnswer(){

let answer =
document.getElementById("answer").value.trim();

if(answer === ""){

alert("Please answer the question.");

return;

}

let communication = 5;

if(answer.length > 50)
communication = 7;

if(answer.length > 100)
communication = 9;

if(answer.length > 150)
communication = 10;

const words =
answer.split(" ");

let technical =
Math.min(
10,
Math.max(5, Math.floor(words.length / 5))
);

let pronunciation =
Math.floor(Math.random() * 3) + 7;

communicationTotal += communication;
technicalTotal += technical;
pronunciationTotal += pronunciation;

clearInterval(timer);
if(recognition){
recognition.stop();
}

document.getElementById("question").innerHTML =
"✅ Answer Recorded. Loading Next Question...";

setTimeout(() => {

if(currentQuestion < 4){

currentQuestion++;

document.getElementById("answer").value = "";

loadQuestion();

}
else{

showReport();

}

},1500);

}

function nextQuestion(){

clearInterval(timer);

if(currentQuestion < 4){

currentQuestion++;

document.getElementById("answer").value = "";

loadQuestion();

}
else{

showReport();

}

}

function showReport(){

clearInterval(timer);
if(recognition){
recognition.stop();
}

let totalAnswered =
currentQuestion + 1;

let avgComm =
(communicationTotal / totalAnswered).toFixed(1);

let avgTech =
(technicalTotal / totalAnswered).toFixed(1);

let avgPron =
(pronunciationTotal / totalAnswered).toFixed(1);

document.getElementById("finalComm").innerHTML =
avgComm;

document.getElementById("finalTech").innerHTML =
avgTech;

document.getElementById("finalPron").innerHTML =
avgPron;

document.getElementById("overall").innerHTML =

`

<h3>🎉 Congratulations ${candidateName}</h3>

<p>
Communication Skills :
${avgComm >= 8 ? "Excellent" : "Good"}
</p>

<p>
Technical Knowledge :
${avgTech >= 8 ? "Strong" : "Needs Improvement"}
</p>

<p>
Pronunciation :
${avgPron >= 8 ? "Excellent" : "Good"}
</p>

<p>
Overall Rating :
${((Number(avgComm)+Number(avgTech)+Number(avgPron))/3).toFixed(1)}/10
</p>

<p>
Interview Status :
Successfully Completed ✅
</p>

<p>
Recommended Focus :
Communication, Technical Knowledge, Confidence
</p>

`;

document.getElementById("report")
.style.display = "block";

}

function startVoice(){

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if(!SpeechRecognition){

alert("Voice recognition not supported in this browser.");

return;

}

try{
if(recognition){
recognition.stop();
}
}catch(err){}

recognition =
new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = true;
recognition.interimResults = true;

let finalTranscript = "";

recognition.start();

recognition.onresult = function(event){

let interimTranscript = "";

for(let i = event.resultIndex;
i < event.results.length;
i++){

if(event.results[i].isFinal){

finalTranscript +=
event.results[i][0].transcript + " ";

}
else{

interimTranscript +=
event.results[i][0].transcript;

}

}

document.getElementById("answer").value =
finalTranscript + interimTranscript;

};

recognition.onerror = function(event){

console.log(event.error);

};



}

window.onload = function(){

document.getElementById("report")
.style.display = "none";

};
