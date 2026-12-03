

const learned_weights = []

// função de ativação (step function), 
// função que decide se o neurônio dispara ou não
const stepFunction = (sum) =>{ return sum >= 0 ? 1 : 0; }

const sumOutput = (inputs, weights) => {
    let sum = 0;
    for (let i = 0; i < inputs.length; i++)
        sum += inputs[i] * weights[i];

    return stepFunction(sum);
}

function train() {
    var logElement = document.getElementById('log');
    var inputs =  [];      // dados de entrada
    var outputs = [];      // dados de saída
    var weights = [0.2, 0.3, 0.4];  // pesos sinápticos

    var learningRate = 0.1;
    var erros = true
    var epochs = 0;
    var maxEpochs = 10000;
    
    // obtém os dados de entrada e saída do formulário
    const inputData = getInputData();
    if (inputData.length === 0) {
        logElement.innerHTML = "LOG: Nenhum dado de entrada fornecido. Treinamento não iniciado.";
        return; // Sai da função se não houver dados de entrada
    }

    // Linhas vazias ou incompletas não formam exemplos de treinamento válidos.
    const hasInvalidData = inputData.some(item =>
        ![item.forte, item.emotivo, item.racional, item.puxa].every(value =>
            Number.isFinite(value) && (value === 0 || value === 1)
        )
    );
    if (hasInvalidData) {
        logElement.innerHTML = "LOG: Preencha todos os campos numéricos com 0 ou 1 antes de treinar.";
        return;
    }
    
    logElement.innerHTML = "LOG: Iniciando treinamento..."; // Atualiza o log para indicar que o treinamento começou
    inputData.forEach((item) => {
        inputs.push([item.forte, item.emotivo, item.racional]);
        outputs.push(item.puxa);
    });

    while (erros && epochs < maxEpochs) {
        epochs++;
        erros = false;
        logElement.innerHTML = "LOG: Treinando modelo..."; 
        for (let i = 0; i < inputs.length; i++) {
            var input  = inputs[i]; // [1, 0, 1]
            var output = outputs[i]; // [1]
            var sum = sumOutput(input, weights);

            if (sum != output) {
                let error = output - sum;
                for (let j = 0; j < weights.length; j++) {
                    weights[j] += learningRate * input[j] * error;
                }
                erros = true; 
            }
        }
    }

    if (erros) {
        logElement.innerHTML = "LOG: O treinamento não convergiu. Verifique se os exemplos podem ser separados pelo modelo.";
        console.warn("Treinamento interrompido após atingir o limite de épocas.");
        return;
    }

    learned_weights.push(...weights);
    console.log("Pesos sinápticos finais: ", learned_weights);
    console.log("Treinamento concluído!");
    logElement.innerHTML = "LOG: Treinamento concluído! "; // Atualiza o log para indicar que o treinamento foi concluído
}
