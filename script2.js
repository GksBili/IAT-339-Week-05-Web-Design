var ul = document.getElementById('mylist');
var li = document.createElement("li");
li.appendChild(document.createTextNode("List F"));
li.setAttribute("id", "listF");
li.classList.add('listClass');
ul.appendChild(li);
