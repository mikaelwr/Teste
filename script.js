
(function() {
    function generateKey() {
        var charset = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
        var key = "";
        for (var i = 0; i < 5; i++) {
            if (i > 0) key += "-";
            for (var j = 0; j < 5; j++) {
                key += charset.charAt(Math.floor(Math.random() * charset.length));
            }
        }
        document.getElementById("keyBox").innerText = key;
    }

    function copyKey() {
        var keyText = document.getElementById("keyBox").innerText;
        if (keyText && keyText !== "Clique no botão para gerar uma key") {
            navigator.clipboard.writeText(keyText).then(() => {
                alert("Key copiada!");
            }).catch(err => {
                console.error("Erro ao copiar: ", err);
            });
        } else {
            alert("Gere uma key antes de copiar!");
        }
    }

    window.generateKey = generateKey;
    window.copyKey = copyKey;
})();
