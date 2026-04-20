const gradeScore=(score) => {
if(score >=70){
    console.log("A");
}
else if( score >=60){
    console.log("B");
}
else if( score >=50){
    console.log("C");
}
else if( score >=40){
    console.log("D");
} 
else {console.log("F")};
};
gradeScore(85);
gradeScore(62);
gradeScore(45);
gradeScore(30);