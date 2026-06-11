/*
Challenge
get all elements with class name row.
loop through the returned results
change the style, textAlign, color, backgroundColor, fontFamily and add a border.
*/
var rowElement = document.getElementsByClassName("row");
console.log(rowElement.length);
for (var i = 0 ; i < rowElement.length; i++) {
   rowElement[i].className += " newstyle";
}
