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

