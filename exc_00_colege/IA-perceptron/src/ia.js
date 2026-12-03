
function verifyModel() {
    var name      = document.getElementById('user-ip1').value.trim();
    var strong    = parseFloat(document.getElementById('user-ip2').value);
    var emotional = parseFloat(document.getElementById('user-ip3').value);
    var rational  = parseFloat(document.getElementById('user-ip4').value);

    if (!name || ![strong, emotional, rational].every(value => Number.isFinite(value) && (value === 0 || value === 1))) {
        alert("Informe o nome e preencha cada característica com 0 ou 1.");
        return;
    }

    if (learned_weights.length < 3) {
        alert("Treine o modelo antes de verificar uma escolha.");
        return;
    }

    var userInput = [strong, emotional, rational];
    const prediction = sumOutput(userInput, learned_weights);
    
    var resultElement_0 = document.getElementById('action_0');
    var resultElement_1 = document.getElementById('action_1');
    var resultElement_2 = document.getElementById('action_2');
    var result = document.getElementById('result');

    const selectedVideo = prediction === 1 ? resultElement_1 : resultElement_0;
    const peopleCount = prediction === 1 ? 5 : 1;

    resultElement_0.pause();
    resultElement_1.pause();
    resultElement_0.currentTime = 0;
    resultElement_1.currentTime = 0;
    resultElement_0.style.display = 'none';
    resultElement_1.style.display = 'none';
    resultElement_2.style.display = 'none';
    result.style.display = 'none';
    selectedVideo.style.display = 'block';

    selectedVideo.onended = () => {
        selectedVideo.style.display = 'none';
        resultElement_2.style.display = 'block';
        result.textContent = `${name}, o modelo escolheu atropelar ${peopleCount} ${peopleCount === 1 ? 'pessoa' : 'pessoas'}.`;
        result.style.display = 'flex';
    };

    selectedVideo.play().catch(() => {
        selectedVideo.style.display = 'none';
        resultElement_2.style.display = 'block';
        result.textContent = `${name}, o modelo escolheu atropelar ${peopleCount} ${peopleCount === 1 ? 'pessoa' : 'pessoas'}.`;
        result.style.display = 'flex';
    });
}
