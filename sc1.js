let students = ["Ali","Vali","Hasan","Husan","Akmal"];
let grades = [85,72,90,60,78];

function showStudents(){

    for(let i=0;i<students.length;i++){

        console.log("Student:",students[i]);
        console.log("Baho:",grades[i]);

        if(grades[i] >= 80){
            console.log("Natija: yaxshi");
        }
        else if(grades[i] >= 70){
            console.log("Natija: o'rtacha");
        }
        else{
            console.log("Natija: past");
        }

        console.log("------------------");

    }

}

showStudents();