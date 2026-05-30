var modulesS1 = [
    { nom: "Algorithmique et structure de données 1",       coef: 5, td: true,  tp: true  },
    { nom: "Structure machine",                              coef: 4, td: true,  tp: false },
    { nom: "Introduction aux systèmes d'exploitation 1",    coef: 3, td: false, tp: true  },
    { nom: "Analyse mathématique 1",                        coef: 3, td: true,  tp: false },
    { nom: "Algèbre 1",                                     coef: 3, td: true,  tp: false },
    { nom: "Electronique fondamentale",                     coef: 1, td: false, tp: false },
    { nom: "Techniques d'expression écrite et bureautique", coef: 1, td: false, tp: true  }
];

var modulesS2 = [
    { nom: "Algorithmique et structure de données 2", coef: 4, td: true,  tp: true  },
    { nom: "Architecture des ordinateurs",             coef: 4, td: true,  tp: true  },
    { nom: "Analyse mathématique 2",                  coef: 3, td: true,  tp: false },
    { nom: "Algèbre 2",                               coef: 3, td: true,  tp: false },
    { nom: "Logique mathématique",                    coef: 3, td: true,  tp: false },
    { nom: "Probabilités et statistique 1",           coef: 2, td: true,  tp: false },
    { nom: "Techniques d'expression orale",           coef: 1, td: false, tp: false }
];

var modules = modulesS1;

function afficherTableau() {
    var corps = document.getElementById("Mod-Table");
    corps.innerHTML = "";

    for (var i = 0; i < modules.length; i++) {
        var ligne = "<tr>";
        ligne += "<td>" + modules[i].nom + "</td>";
        ligne += "<td><span class='Badge'>" + modules[i].coef + "</span></td>";

        if (modules[i].td) {
            ligne += "<td><input type='number' class='Note-Input' id='td_" + i + "' min='0' max='20' step='0.25' placeholder='—'></td>";
        } else {
            ligne += "<td><span class='Vide'>—</span></td>";
        }

        if (modules[i].tp) {
            ligne += "<td><input type='number' class='Note-Input' id='tp_" + i + "' min='0' max='20' step='0.25' placeholder='—'></td>";
        } else {
            ligne += "<td><span class='Vide'>—</span></td>";
        }

        ligne += "<td><input type='number' class='Note-Input' id='exam_" + i + "' min='0' max='20' step='0.25' placeholder='—'></td>";
        ligne += "</tr>";

        corps.innerHTML += ligne;
    }

    document.getElementById("Resultat").style.display = "none";
}

document.getElementById("btn-S1").addEventListener("click", function() {
    modules = modulesS1;
    document.getElementById("btn-S1").className = "Btn-Sem Actif";
    document.getElementById("btn-S2").className = "Btn-Sem";
    afficherTableau();
});

document.getElementById("btn-S2").addEventListener("click", function() {
    modules = modulesS2;
    document.getElementById("btn-S2").className = "Btn-Sem Actif";
    document.getElementById("btn-S1").className = "Btn-Sem";
    afficherTableau();
});

document.getElementById("Btn-Calc").addEventListener("click", function() {
    var totalPondere = 0;
    var totalCoef = 0;

    for (var i = 0; i < modules.length; i++) {
        var exam = parseFloat(document.getElementById("exam_" + i).value);
        var td = 0;
        var tp = 0;

        if (modules[i].td) {
            td = parseFloat(document.getElementById("td_" + i).value);
        }
        if (modules[i].tp) {
            tp = parseFloat(document.getElementById("tp_" + i).value);
        }

        if (isNaN(exam) || exam < 0 || exam > 20) {
            alert("Note examen invalide : " + modules[i].nom);
            return;
        }
        if (modules[i].td) {
            if (isNaN(td) || td < 0 || td > 20) {
                alert("Note TD invalide : " + modules[i].nom);
                return;
            }
        }
        if (modules[i].tp) {
            if (isNaN(tp) || tp < 0 || tp > 20) {
                alert("Note TP invalide : " + modules[i].nom);
                return;
            }
        }

        var note = 0;
        if (modules[i].td && modules[i].tp) {
            note = ((td + tp) / 2) * 0.40 + exam * 0.60;
        } else if (modules[i].td) {
            note = td * 0.40 + exam * 0.60;
        } else if (modules[i].tp) {
            note = tp * 0.40 + exam * 0.60;
        } else {
            note = exam;
        }

        totalPondere = totalPondere + note * modules[i].coef;
        totalCoef = totalCoef + modules[i].coef;
    }

    var moyenne = totalPondere / totalCoef;

    document.getElementById("Aff-Note").textContent = moyenne.toFixed(2) + " / 20";

    if (moyenne >= 16) {
        document.getElementById("Aff-Note").className    = "Res-Note ok";
        document.getElementById("Aff-Mention").textContent = "Très Bien";
        document.getElementById("Aff-Mention").className = "Res-Mention ok";
    } else if (moyenne >= 14) {
        document.getElementById("Aff-Note").className    = "Res-Note ok";
        document.getElementById("Aff-Mention").textContent = "Bien";
        document.getElementById("Aff-Mention").className = "Res-Mention ok";
    } else if (moyenne >= 12) {
        document.getElementById("Aff-Note").className    = "Res-Note ok";
        document.getElementById("Aff-Mention").textContent = "Assez Bien";
        document.getElementById("Aff-Mention").className = "Res-Mention ok";
    } else if (moyenne >= 10) {
        document.getElementById("Aff-Note").className    = "Res-Note warn";
        document.getElementById("Aff-Mention").textContent = "Passable";
        document.getElementById("Aff-Mention").className = "Res-Mention warn";
    } else {
        document.getElementById("Aff-Note").className    = "Res-Note bad";
        document.getElementById("Aff-Mention").textContent = "Non validé";
        document.getElementById("Aff-Mention").className = "Res-Mention bad";
    }

    var listeMods = document.getElementById("Liste-Mods");
    listeMods.innerHTML = "";

    for (var i = 0; i < modules.length; i++) {
        var exam = parseFloat(document.getElementById("exam_" + i).value);
        var td = 0;
        var tp = 0;

        if (modules[i].td) {
            td = parseFloat(document.getElementById("td_" + i).value);
        }
        if (modules[i].tp) {
            tp = parseFloat(document.getElementById("tp_" + i).value);
        }

        var note = 0;
        if (modules[i].td && modules[i].tp) {
            note = ((td + tp) / 2) * 0.40 + exam * 0.60;
        } else if (modules[i].td) {
            note = td * 0.40 + exam * 0.60;
        } else if (modules[i].tp) {
            note = tp * 0.40 + exam * 0.60;
        } else {
            note = exam;
        }

        var couleur = "";
        if (note >= 12) {
            couleur = "ok";
        } else if (note >= 10) {
            couleur = "warn";
        } else {
            couleur = "bad";
        }

        listeMods.innerHTML += "<div class='Mod-Ligne'><span class='Mod-Nom'>" + modules[i].nom + "</span><span class='Mod-Val " + couleur + "'>" + note.toFixed(2) + " / 20</span></div>";
    }

    document.getElementById("Resultat").style.display = "block";
    document.getElementById("Resultat").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("Btn-Reset").addEventListener("click", function() {
    document.getElementById("Resultat").style.display = "none";
    var inputs = document.getElementsByClassName("Note-Input");
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].value = "";
    }
});

afficherTableau();
