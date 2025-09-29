const LISTAT = 'listat';

function guardarTareas(tarea){
    var tarea = JSON.parse(localStorage.getItem(LISTAT)) || [];
    tarea.push({tarea: tarea});
    localStorage.setItem(LISTAT, JSON.stringify(tarea));

function obtenerTareas(){
    return JSON.parse(localStorage.getItem(LISTAT)) || [];
    }

function eliminarTareas(indice){
    var tarea = obtenerTareas();
    tarea.splice(indice,1);
    localStorage.setItem(LISTAT, JSON.stringify(tarea));
}
}