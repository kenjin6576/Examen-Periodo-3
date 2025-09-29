var inputTarea = document.getElementById('tarea');
var inputAgregar = document.getElementById('btnAgregar');
var lista = document.getElementById('lista');

function mostrarTarea(){
    var tarea = obtenerTareas();
    lista.innerHTML = '';
    var total = 0;
    
    for(var i =0; i<tarea.length; i++){
        var li = document.createElement('li');
        li.textContent = tarea[i].tarea;

        var btn = document.createElement('button');
        btn.textContent = 'X'
        (function(index){
            btn.onclick = function(){
                eliminarTareas(index);
                mostrarTareas();
            }
        })(i);

        li.appendChild(btn);
        lista.appendChild(li);

    }
}

btnAgregar.onclick = function(){
    var tarea = inputTarea.value;
    if(tarea!==''){
        guardarTareas(tarea);
        inputTarea.value='';
        mostrarTareas();
    }

}
 
mostrarTareas();
