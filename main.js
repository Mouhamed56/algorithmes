process.stdout.write("Entrez une phrase qui se termine par un point : ");

let longueur = 0;
let mots = 1;
let voyelles = 0;

process.stdin.on("data", (data) => {
  const phrase = data.toString().trim();

  for (let i = 0; i < phrase.length; i++) {
    const caractere = phrase[i];

    
    longueur++;

    
    
    if (caractere === " ") {
      mots++;
    }


    if ("aeiouAEIOU".includes(caractere)) {
      voyelles++;
    }

    
    if (caractere === ".") {
      break;
    }
  }

  console.log("Longueur :", longueur);
  console.log("Nombre de mots :", mots);
  console.log("Nombre de voyelles :", voyelles);

  process.exit();
});