function convert() {
  const raw = document.getElementById('userInput').value;
  const normalized = raw.replace(',', '.'); // soporta coma y punto
  const inputValue = Number(normalized); 

  const unit = document.getElementById('unit').value;
  const milesToKm = unit === 'milesToKm';
  const factor = 1.60934;

  let result;
  let fromLabel;
  let toLabel;

  if (milesToKm) {
    // millas -> km
    result = inputValue * factor; 
    fromLabel = 'millas';
    toLabel = 'km';
  } else {
    // km -> millas
    fromLabel = 'km';
    result = inputValue / factor; 
    toLabel = 'millas';
  }

  const resultString = `${inputValue} ${fromLabel} son ${Number(
    result.toFixed(4)
  )} ${toLabel}`;

  document.getElementById('resultElement').textContent = resultString;
  console.log(resultString);
}