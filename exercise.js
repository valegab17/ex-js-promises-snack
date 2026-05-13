/* Ottieni il titolo di un post con una Promise.

Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}
🎯 Bonus: Ottieni l'intero post con l'autore
Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}. */

function getPostTitle(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => resolve(post.title))
            .catch(error => reject(error))
    })

}

getPostTitle(1)
    .then(title => console.log("Titolo del post:", title))
    .catch(error => console.error(error));


//funzione per richiamare l'intero post


function getPost(id) {
    return new Promise((resolve, reject) => {
        fetch(`https://dummyjson.com/posts/${id}`)
            .then(res => res.json())
            .then(post => {

                fetch(`https://dummyjson.com/users/${post.userId}`)
                    .then(res => res.json())
                    .then(user => {
                      const result = {
                        ...post,
                        user
                      }
                      resolve(result)
                    })
                    .catch(err => reject(err));
            })
            .catch(err => reject(err))

    })

}

getPost(1)
    .then(post => {
        console.log(post)
        console.log("User ID:", post.userId)
    })
    .catch(error => console.error(error))

/* 
    //SNACK "2"   Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6. Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.
🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato. Se il numero esce due volte di fila, stampa "Incredibile!". */


function lanciaDado() {
    return new Promise((resolve, reject) => {
        console.log("Lanciando i dadi..");
        //faccio qundi una funzione set timeout per impostare quanto tempo deve passare prima di generare il numero casuale
        setTimeout(() => {
            const fail = Math.random() < 0.2;

            if (fail) {
                //il dado si incastra nel 20% dei casi
                reject("Impara a tirare! Il dado è caduto dal tavolo!");
            }
            else{
                    //se invece va tutto a buon fine allora generiamo il numero
                    const numeroCorretto = Math.floor(Math.random() *6 ) + 1;
                    resolve(numeroCorretto);

            }

        }, 3000);

    })

}

//eseguo la funzione creata
lanciaDado()
    .then(numero => console.log("Successo! È uscito:", numero))
    .catch(err => console.error(err))