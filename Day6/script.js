console.log("JS繋がってる")

const button = document.getElementById("checkBtn");
const input = document.getElementById("scoreinput");
const result = document.getElementById("result");

function judgeScore(score){
    if(score >=90 ){
        return "A（合格）";
    }else if(score >= 70){
        return "B（合格）";
    }else if(score >= 50){
        return "C（再試験）";
    }else{
        return "D（不合格）";
    }
}

function checkScore(){

    const value = input.value.trim();
    const score = Number(value);

   if(value ===""){
        result.textContent = "点数を入力してください";
        return;
    }
    if(isNaN(score)){
        result.textContent = "数字を入力してください";
        return;
    }
     if(score <0 || score >100){
        result.textContent = "0~100の間で入力してください";
        return;
    }

    const grade = judgeScore(score);
    result.textContent = "判定結果：" + grade;

    input.value = "";
    input.focus();
}
button.addEventListener("click",checkScore);

input.addEventListener("keydown",function(event){
    if(event.key ==="Enter"){
        checkScore();
    }

});