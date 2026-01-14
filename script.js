document.write("<h1>MARKSHEET</h1>");

let stdname = prompt("Enter your name:");
document.write("Name: " + stdname + "<br>");

let age = parseInt(prompt("Enter your age:"));
document.write("Age: " + age + "<br><br>");

let math = parseInt(prompt("Enter your Math marks:"));
let english = parseInt(prompt("Enter your English marks:"));
let chemistry = parseInt(prompt("Enter your Chemistry marks:"));
let physics = parseInt(prompt("Enter your Physics marks:"));

document.write("Math: " + math + "<br>");
document.write("English: " + english + "<br>");
document.write("Chemistry: " + chemistry + "<br>");
document.write("Physics: " + physics + "<br><br>");

let total = math + english + chemistry + physics;
document.write("Total Marks: " + total + " / 400<br>");

let percentage = (total / 400) * 100;
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");


let grade;
if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}

document.write("Grade: " + grade);