# Ex.06 Design of a Standard Calculator
## Date:11.12.26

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
  <title> My Calculator</title>
  <link rel="stylesheet" href="cal.css">
  <script src="meg.js"></script>
</head>
<body>

<div class="calculator">
  <h3> Meganath.G (26019301) </h3>
   <input type="text" id="screen" disabled>
   <br><br>

    <button onclick="append('1')">1</button>
    <button onclick="append('2')">2</button>
    <button onclick="append('3')">3</button>
    <button onclick="append('/')">/</button><br><br>
    <button onclick="append('4')">4</button>
    <button onclick="append('5')">5</button>
    <button onclick="append('6')">6</button>
    <button onclick="append('*')">*</button><br><br>
    <button onclick="append('7')">7</button>
    <button onclick="append('8')">8</button>
    <button onclick="append('9')">9</button>
    <button onclick="append('-')">-</button><br><br>
    <button onclick="append('0')">0</button>
    <button onclick="equalto()">=</button>
    <button onclick="remove()">AC</button>
    <button onclick="append('+')">+</button>
  </div>
</div>

</body>
</html>


cal.css

body {
    background-color: lightblue;
    font-family: Arial, sans-serif;
    text-align: center;
}

.calculator {
    width: 300px;
    margin: 100px auto;
    padding: 20px;
    background-color: white;
    border: 3px solid black;
    border-radius: 15px;
}

h3 {
    color: darkblue;
}

#screen {
    width: 90%;
    height: 40px;
    font-size: 22px;
    text-align: right;
    margin-bottom: 10px;
    border: 2px solid black;
    border-radius: 5px;
}

button {
    width: 55px;
    height: 45px;
    font-size: 18px;
    background-color: lightgray;
    border: 1px solid black;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background-color: orange;
}

button:active {
    background-color: yellow;
}


meg.js

function append(d)
{
    var display=document.getElementById("screen").value+=d;

}
function equalto()
{
    var expr=document.getElementById("screen").value;
    document.getElementById("screen").value=eval(expr);

}
function remove()
{
    document.getElementById("screen").value='';
}



```
## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
