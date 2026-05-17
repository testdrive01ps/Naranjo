const questions = [

{
question:"1. มีรายงานยืนยันการเกิด ADR นี้มาก่อนหรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
},

{
question:"2. อาการเกิดขึ้นหลังได้รับยาที่สงสัยหรือไม่?",
answers:[
["ใช่ +2",2],
["ไม่ใช่ -1",-1],
["ไม่ทราบ 0",0]
]
},

{
question:"3. อาการดีขึ้นเมื่อหยุดยา หรือให้ยาต้านเฉพาะหรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
},

{
question:"4. อาการเกิดซ้ำเมื่อได้รับยาเดิมเข้าไปใหม่หรือไม่?",
answers:[
["ใช่ +2",2],
["ไม่ใช่ -1",-1],
["ไม่ทราบ 0",0]
]
},

{
question:"5. มีสาเหตุอื่นที่ทำให้เกิดอาการนี้ได้เองหรือไม่?",
answers:[
["ใช่ -1",-1],
["ไม่ใช่ +2",2],
["ไม่ทราบ 0",0]
]
},

{
question:"6. อาการเกิดขึ้นอีกหรือไม่เมื่อให้ยาหลอก placebo?",
answers:[
["ใช่ -1",-1],
["ไม่ใช่ +1",1],
["ไม่ทราบ 0",0]
]
},

{
question:"7. ตรวจพบยาในระดับที่เป็นพิษหรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
},

{
question:"8. อาการรุนแรงขึ้นเมื่อเพิ่มขนาดยา หรือดีขึ้นเมื่อลดขนาดยาหรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
},

{
question:"9. ผู้ป่วยเคยมีอาการลักษณะเดียวกันจากยาเดิมหรือยากลุ่มใกล้เคียงกันมาก่อนหรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
},

{
question:"10. มีหลักฐาน objective evidence ยืนยัน ADR นี้หรือไม่?",
answers:[
["ใช่ +1",1],
["ไม่ใช่ 0",0],
["ไม่ทราบ 0",0]
]
}

];

const container =
document.getElementById("questionsContainer");

const selectedAnswers = {};

questions.forEach((q,index)=>{

const row = document.createElement("div");
row.className = "question-row";

const questionDiv = document.createElement("div");
questionDiv.className = "question";
questionDiv.innerText = q.question;

const answerDiv = document.createElement("div");
answerDiv.className = "answer-group";

q.answers.forEach(ans=>{

const btn = document.createElement("button");

btn.className = "answer-btn";

btn.innerText = ans[0];

btn.onclick = ()=>{

selectedAnswers[index] = ans[1];

const siblings =
answerDiv.querySelectorAll(".answer-btn");

siblings.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

calculateScore();

};

answerDiv.appendChild(btn);

});

row.appendChild(questionDiv);

row.appendChild(answerDiv);

container.appendChild(row);

});

function calculateScore(){

let total = 0;

for(let key in selectedAnswers){
total += selectedAnswers[key];
}

const scoreElement =
document.getElementById("totalScore");

const resultElement =
document.getElementById("resultText");

const lines =
document.querySelectorAll(".result-left div");

scoreElement.innerText = total;

let result = "";
let color = "";

if(total >= 9){

result = "Definite ADR";
color = "#d64541";

lines[0].style.color = "#d64541";
lines[1].style.color = "#999";
lines[2].style.color = "#999";
lines[3].style.color = "#999";

}
else if(total >= 5){

result = "Probable ADR";
color = "#e67e22";

lines[0].style.color = "#999";
lines[1].style.color = "#e67e22";
lines[2].style.color = "#999";
lines[3].style.color = "#999";

}
else if(total >= 1){

result = "Possible ADR";
color = "#c49a00";

lines[0].style.color = "#999";
lines[1].style.color = "#999";
lines[2].style.color = "#c49a00";
lines[3].style.color = "#999";

}
else{

result = "Doubtful ADR";
color = "#636e72";

lines[0].style.color = "#999";
lines[1].style.color = "#999";
lines[2].style.color = "#999";
lines[3].style.color = "#636e72";

}

scoreElement.style.color = color;
resultElement.style.color = color;

resultElement.innerText = result;

}