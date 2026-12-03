
function getInputData() {
    const inputRows = document.querySelectorAll('.input-row');
    const inputData = [];
    if (inputRows.length === 0) { return [];}

    inputRows.forEach(row => {
        const name = row.querySelector('input[type="text"]').value;
        const forte = parseFloat(row.querySelector('input[range="0,1"]').value);
        const emotivo = parseFloat(row.querySelectorAll('input[range="0,1"]')[1].value);
        const racional = parseFloat(row.querySelectorAll('input[range="0,1"]')[2].value);
        const puxa = parseFloat(row.querySelectorAll('input[range="0,1"]')[3].value);

        inputData.push({ name, forte, emotivo, racional, puxa });
    });

    return inputData;
}

function clearInputData() {
    const inputRows = document.querySelectorAll('.input-row');

    inputRows.forEach(row => {
        row.querySelector('input[type="text"]').value = '';
        row.querySelector('input[range="0,1"]').value = '';
        row.querySelectorAll('input[range="0,1"]')[1].value = '';
        row.querySelectorAll('input[range="0,1"]')[2].value = '';
        row.querySelectorAll('input[range="0,1"]')[3].value = '';
    });

    const logElement = document.getElementById('log');
    if (logElement) {
        logElement.textContent = "LOG: Inputs limpos. Preencha os dados antes de treinar.";
    }
}
