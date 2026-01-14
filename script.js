let num = parseInt(prompt("Enter a number to see your table:"));

document.write("table of any number you want" );
 document.write("<br></br>")
for (let i = 1; i <= 10; i++) {
    document.write(`${num} × ${i} = ${num * i} `);
     document.write("<br></br>")
}