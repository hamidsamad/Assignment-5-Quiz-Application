const quiz = [
{
    question:"JavaScript is?",
    options:["Programming Language","Database","Browser"],
    answer:"Programming Language"
},
{
    question:"2 + 2 = ?",
    options:["3","4","5"],
    answer:"4"
},
{
    question:"HTML stands for?",
    options:["Hyper Text Markup Language","High Text Machine Language","Home Tool Markup Language"],
    answer:"Hyper Text Markup Language"
}
];

let index = 0, score = 0;

const loadQuestion = () => {
    if(index === quiz.length){
        document.querySelector(".quiz").innerHTML =
        `<h2 style="color:#2575fc;">🎉 Quiz Finished!</h2>
         <h3 style="color:#28a745;">Score: ${score}/${quiz.length}</h3>`;
        return;
    }

    question.innerText = quiz[index].question;
    options.innerHTML = "";

    quiz[index].options.forEach(opt=>{
        options.innerHTML += `<button onclick="check('${opt}')">${opt}</button>`;
    });
}

const check = (ans) => {
    result.innerText = ans === quiz[index].answer ? "✅ Correct" : "❌ Wrong";
    score += ans === quiz[index].answer ? 1 : 0;
    index++;

    setTimeout(()=>{
        result.innerText="";
        loadQuestion();
    },800);
}

loadQuestion();