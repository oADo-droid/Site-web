document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("btnTester").addEventListener("click", function(event) {


        let erreurs = 0;

        let nomGuerre = document.querySelector("select[name='nomGuerre']").value;
        if (nomGuerre !== "Saint Graal") {
            erreurs++;
        }

        let esprit = document.querySelector("select[name='esprit']").value;
        if (esprit !== "esprit héroïque") {
            erreurs++;
        }

        let maitre = document.querySelector("select[name='Maitre']").value;
        if (maitre !== "Maitre") {
            erreurs++;
        }

        let reponseSaber = document.querySelector("input[name='Saber']").value.trim().toLowerCase();
        if (reponseSaber !== "saber") {
            erreurs++;
        }

        let veutReponse = document.querySelector("input[name='veut']:checked");
        if (!veutReponse || veutReponse.value !== "OUI") {
            erreurs++;
        }

        if (erreurs === 0) {
            alert("🎉 Félicitations ! Toutes les réponses sont correctes !");
        } else {
            alert("❌ Vous avez " + erreurs + " erreur(s). Réessayez !");
        }
    });
});
