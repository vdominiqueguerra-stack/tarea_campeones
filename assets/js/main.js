// actualizarDOM() es una función que almaceda la información de los campeones y la plasma en la página web.
// document representa toda mi p+agina html.
// getElementById(): representa una función. Su misión es buscar un elemento contenido en html en base a su id.
// innerText: es una propiedad. Puede cambiar el texto del elemento contenido en html.
// champ1 y champ2: están representando a nuestros campeones.
// .hp: es una propiedad de nuestros campeones. Corresponde a los puntos de vida.
// 'vida1' y 'vida2: Son los identificadores (id) contenidos en el html.
// Lo que se estaría diciendo es: dirígete al documento, localiza el elemento que tiene como id el nombre de vida y modifícale su texto reemplazándolo por el valor actual de vida del primer campeon champ1.
function actualizarDOM() {
    document.getElementById('vida1').innerText = champ1.hp;  
    document.getElementById('vida2').innerText = champ2.hp; // Modificar el contenido de vida2 de champ2, por el de hp ( lo mismo que la línea anterior).
           
    // if: si condicional. Dice: si champ1 no está vivo, entonces ejecuta o haz esto...
    if (!champ1.isAlive) {
        // la línea 16 está diciendo con document: anda a html y con getElementById busca el elemendo id que es card1, y agrégale una característica (aquí no estoy muy segura de esto, pero es lo que entiendo), la cual es que está derrotado.
        document.getElementById('card1').classList.add('derrotado');
        document.getElementById('btn1').disabled = true;  // Esta línea dice: busca en el documento un elemento que el id tiene el valor de btn1. disables es una propiedad del elemento que se encuentra, en este caso sería una prop. de btn1, indica si el botón se encuentra activo (encendido) o inactivo (apagado).
    }                                                     // Y esta línea estaría accediendo al DOM para buscar un elemento id mediante su valor btn1.  Esto lo busqué con IA porque no lo entendí y llegué a esto (con mis palabras): disables lo podemos tomar como "¿está deshabilitado el botón?" y colocamos true para indicar que sí, por lo que el botón queda desactivado o bloqueado.
                                                         // Quiere decir. entonces la línea 17: busca el elemento btn y desactívalo.

// if: si condicional. Dice: si champ2 no está vivo, entonces ejecuta o haz esto...
    if (!champ2.isAlive) {
        document.getElementById('card2').classList.add('derrotado');     // la línea 23 está diciendo con document: anda a html y con getElementById busca el elemendo id que es card1, y agrégale una característica (aquí no estoy muy segura de esto, pero es lo que entiendo), la cual es que está derrotado.
        document.getElementById('btn2').disabled = true;                // anda al documento y busca el elemento id que tiene el valor btn2 y desactívalo.
    }
}

// esta es una función que va a registrar un dato para ejecutar alguna acción.
function registrarLog(mensaje) {
    //const está diciendo "voy a crear un nombre para guardar algo, entonces crea logDiv y en logDiv se guarda el elemento que tiene el ID log".
    const logDiv = document.getElementById('log');
    logDiv.innerHTML += `<p>${mensaje}</p>`;   //logDiv es la propiedad donde guardamos el elemento que tiene el ID log. innerHTML nos permite realizar modificaciones en etiquetas específicas de html.
                                               // el += nos señala que agregaremos una informacióna dicional en html (párrafo).
                                               // Entonces, la línea 32 estaría diciéndole al programa que recoja el elemento HTML logDiv y le añada un  párrafo nuevo (<p>) que contiene el mensaje que recibimos.
    logDiv.scrollTop = logDiv.scrollHeight; // Auto-scroll  // EN esta línea se está indicando que cada vez que exista un mensaje nuevo, el scroll inmediamente nos llevará al final para observar inmediatamente lo último que apareció.
}
// Esta es una función y el nombre "ejecutar turno" es el que se le asigna a la función con la intención de representar la acción que se va a realizar. "atacante" y "defendor" corresponden a los parámetros.
function ejecutarTurno(atacante, defensor) {         // Se le está diciendo al programa que vamos a tener a un "atacante" y a un "defensor".
    const resultado = atacante.attack(defensor);     // "const resultado" es una variable que va a guardar el resultado luego de un ataque.
                                                     // se da la orden de que el atacante comience a atacar al defensor -- Esto ya es la acción.


    if (!resultado) return; // Si alguien ya está muerto, no hace nada.

    let mensaje = `<strong>${atacante.name}</strong> ataca a ${defensor.name} causando ${resultado.finalDamage} de daño.`;  // let mensaje es una variable donde vamos a guardar indo. sobre el resultado que se vaya produciendo.
                                                                                                                            // el strong está indicándole al navegador que todo texto de ahora en adelante lo ponga en negrita. Lo que
                                                                                                                            // se va a ver en negrita es el nombre del atacante, esto visualmente es más óptimo para que el usuario identifique quién 
                                                                                                                            // realizó la acción.
                                                                                                                            // se le ordena al atacante que ataque al defensor y en
                                                                                                                            // finaldamage es la propiedad la cual contiene el número de daño que se realizó.   
    if (resultado.isCritical) mensaje += " <em>¡Golpe Crítico!</em>"; // if (resultado.isCritical) esto corresponde a una condición al contemplar "if", lo que está diciendo es: si el resultado es crítico, entonces ejecuta esto.
                                                                    // mensaje += esto significa que se agregue la info. al final de lo que ya estaba.
    registrarLog(mensaje);                                          // y ese mensaje se mostrará con registrarLog(mensaje);  

    if (!defensor.isAlive) {          // está diciendo: si el defensor no está vivo, entonces haz esto...
        registrarLog(`💀 <strong>¡${defensor.name} ha sido derrotado!</strong>`);   // registrarLog muestra los mensajes, es como un historial de lo que va ocurriendo con los personales.
    }                                                                               // y quiere decir entonces, uniéndolo con la línea anterior, que si el defensor no está vivo, entocnes que
                                                                                   // se muestre el mensaje (por eso el strong) que "ha sido derrotado."

                                                                                   
    actualizarDOM();   // se debe actualizar el DOm ya que hubo un ataque y un personaje murió. Si no se actualiza, esta nueva información no se visibilizará.
}

actualizarDOM()

document.getElementById('btn1').addEventListener("click", () => {   // se le está pidiendo al navegador que busque en html una etiqueta id que contiene el valor btn1.
    ejecutarTurno(champ1, champ2)                                   // para que el botón cumpla su misión, se utiliza document.getElementById('btn1'), con esto se le está pidiendo al navegador que busque en html el elemento con ese id.
                                                                    //y se agrega un evento con ".addEventListener" que consiste que al clickear, se va a ejecutar el turno de uno de los personajes.
});

document.getElementById('btn2').addEventListener("click", () => {     // esto es exactamente lo mismo que las líneas 66 y 67, la diferencia es que ahora el champ2 es quiem va a atacar.
    ejecutarTurno(champ2, champ1)
});