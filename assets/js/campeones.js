// los campeones son los personajes que van a peliar
//Clase general de la cual crearemos nuevas clases
class Champions {
    // constructor almacena las características que va a tener nuestro Objeto
    constructor(name, damage, criticalLuck, criticalMultiplier, hp) {
        this.name = name                                   // this.name es la propiedad. Es como un contenedor. name es el valor que está recibiendo esta propiedad.
        this.damage = damage                              // this.damage es la propiedad. Es como un contenedor. damage es el valor que está recibiendo esta propiedad.
        this.criticalLuck = criticalLuck                 // this.criticalLuck es la propiedad. Es como un contenedor. criticalLuck es el valor que está recibiendo esta propiedad.
        this.criticalMultiplier = criticalMultiplier    // this.criticalMultiplier es la propiedad. Es como un contenedor. criticalMultiplier es el valor numérico que está recibiendo esta propiedad.
        this.hp = hp                                   // this.hp es la propiedad. Es como un contenedor. hp es el valor numérico que está recibiendo esta propiedad.
        this.isAlive = true                           // Todos los personajes o campeones parten estando vivos, por lo tanto se asugna valor boleano "true".
    }
    // Esto es un método. La finalidad es que se ataque al oponente por eso se utiliza attack y target para indicarle que atacaremos un objetivo.
    attack(target) {
        //Si el campeón (u oponente/enemigo) está muerto, no se efectúa la acción de atacar, por eso retorna con un false.
        if (!this.isAlive || !target.isAlive) return false;   //target lo utilizamos para precisar a quién queremos golpear (otro campeón).

        let finalDamage = this.damage      // let finalDamage es una variable. Se usa let ya que esto puede cambiar, por lo tanto, const no nos serviría en este caso. // this.damage(no estoy segura) creo que es el daño preestablecido y que puede modificarse con un daño crítico.
        const isCritical = Math.random() < this.criticalLuck;

        if (isCritical) {  //Aquí quiere decir si fue o no crítico el golpe (o el daño).
            finalDamage = Math.round(this.damage * this.criticalMultiplier)  //finalDamage es el resultado de esta ronda en cuanto al golpe.  El Math.round() se usa para redondear el resultado y no salga por ejemplo de golpe: 15,8 (se ve extraño) 
        }
        //Método. Se le informa a target que recibió un ataque y calcule la pérdida de vida (aquí no estoy muy segura, me gustaría retroalimentación en los comentarios de la tarea por favor :( ))
        target.recieveDamage(finalDamage)

        return { finalDamage, isCritical } // {finalDamage: 10, isCritical: true}
    }

    recieveDamage(damage) {
        if (!this.isAlive) return false

        this.hp -= damage

        if (this.hp <= 0) {
            this.hp = 0
            this.isAlive = false
        }

        console.log(damage, this.hp, this.name)
    }
}

const champ1 = new Champions("Pancho", 20, 0.1, 1.5, 10000)
const champ2 = new Champions("Huachimingo", 21, 0.2, 1.6, 9000)