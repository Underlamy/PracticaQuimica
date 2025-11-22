import Chart from 'chart.js/auto';

data = [];

document.getElementById("btnDatos").addEventListener("click", function(){
    const dataSal = document.getElementById("mSal");

    const tbody = document.getElementsByTagName("tbody")[0];
    const nuevaFila = tbody.insertRow();

    const rowAgua = nuevaFila.insertCell(0);
    const rowSal = nuevaFila.insertCell(1);

    rowAgua.textContent = 50;
    rowSal.textContent = dataSal.value;

    data += [50, dataSal.value];
    console.log(data);

    dataSal.value = undefined;
});