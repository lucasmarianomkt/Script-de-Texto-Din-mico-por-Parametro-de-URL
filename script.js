<script>
(function() {
    function trocarTexto() {
        const urlParams = new URLSearchParams(window.location.search);
        const valorLP = urlParams.get('lp');
        
        // Define a frase final (ou a padrão se não tiver parâmetro)
        let textoSubstituto = "A SUA EMPRESA"; 

        if (valorLP) {
            const masculinos = ['delivery', 'restaurante', 'escritorio', 'comercio', 'negocio', 'posto', 'hotel', 'petshop', 'hospital', 'e-commerce'];
            const termo = valorLP.toLowerCase().trim();
            textoSubstituto = masculinos.includes(termo) ? "O SEU " + termo.toUpperCase() : "A SUA " + termo.toUpperCase();
        }

        // Busca em todos os elementos, mas só altera o TEXTO, preservando as Tags de estilo do Elementor
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while(node = walker.nextNode()) {
            if (node.nodeValue.includes('[[DINAMICO]]')) {
                node.nodeValue = node.nodeValue.replace('[[DINAMICO]]', textoSubstituto);
            }
        }
    }

    // Roda rápido e depois garante
    trocarTexto();
    window.addEventListener('load', trocarTexto);
    setTimeout(trocarTexto, 1000);
})();
</script>
