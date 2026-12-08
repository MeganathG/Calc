# Ex.06 Design of a Standard Calculator
## Date:

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :

```
cal.html

<html>
    <head>
        <title> Calculator </title>
        <script src="cal.js"></script>
        <link href="cal.css" rel="stylesheet">
    </head>
    <body>
        <div class="man">
        <h1>Meganath.G (26019301)</h1>
            <input type="text" id="t1" disabled>
            <br></br>
            <button onclick="AC()">AC</button>
            <button onclick="AppendNumber('1')">1</button>
            <button onclick="AppendNumber('2')">2</button>
            <button onclick="AppendOperator('*')">X</button>
            <br></br>
            <button onclick="AppendNumber('3')">3</button>
            <button onclick="AppendNumber('4')">4</button>
            <button onclick="AppendNumber('5')">5</button>
            <button onclick="AppendOperator('/')">/</button>
            <br></br>
            <button onclick="AppendNumber('6')">6</button>
            <button onclick="AppendNumber('7')">7</button>
            <button onclick="AppendNumber('8')">8</button>
            <button onclick="AppendOperator('+')">+</button>
            <br></br>
            <button onclick="AppendNumber('9')">9</button>
            <button onclick="AppendNumber('0')">0</button>
            <button onclick="AppendOperator('-')">-</button>
            <button onclick="result()">=</button>
        </div>
    </body>
</html>

cal.css

body{
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
}

.man {
    
    border: solid black;
    border-width: 6px;
    border-radius:20px;
    padding: 20px;
    width: 260px;
    text-align: center;
     


}

cal.js

function AppendNumber(x) {
    document.getElementById('t1').value+=x;
    
}
function AppendOperator(y){
    document.getElementById('t1').value+=y;
}
function AC(){
    document.getElementById('t1').value=" ";
}
function result(){
    var expr=document.getElementById('t1').value;
    document.getElementById('t1').value=eval(expr);
}

```
## OUTPUT:

![alt text]({7A6DF83E-2926-4A9E-929B-384E71E7EDE5}.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
