document.addEventListener("DOMContentLoaded", () => {
  // 1. OBTENER ELEMENTOS DEL DOM
  const ctx = document.getElementById('consumptionChart').getContext('2d');

  // Sliders
  const c0_slider = document.getElementById('c0');
  const pmc_slider = document.getElementById('pmc');
  const tasa_t_slider = document.getElementById('tasa_t');
  const t0_slider = document.getElementById('t0');
  const tr_slider = document.getElementById('tr');
  const i_slider = document.getElementById('i'); // Nuevo
  const g_slider = document.getElementById('g'); // Nuevo

  // Etiquetas de valor
  const c0_val = document.getElementById('c0_val');
  const pmc_val = document.getElementById('pmc_val');
  const tasa_t_val = document.getElementById('tasa_t_val');
  const t0_val = document.getElementById('t0_val');
  const tr_val = document.getElementById('tr_val');
  const i_val = document.getElementById('i_val'); // Nuevo
  const g_val = document.getElementById('g_val'); // Nuevo
  
  // Displays de resultados
  const simplified_display = document.getElementById('simplified_display');
  const equilibrium_display = document.getElementById('equilibrium_display'); // Nuevo

  let consumptionChart; 

  // 2. FUNCIÓN PARA ACTUALIZAR EL GRÁFICO
  function updateChart() {
    // Obtener valores de los sliders
    const C0 = parseFloat(c0_slider.value);
    const c = parseFloat(pmc_slider.value);
    const t = parseFloat(tasa_t_slider.value);
    const T0 = parseFloat(t0_slider.value);
    const TR = parseFloat(tr_slider.value);
    const I = parseFloat(i_slider.value); // Nuevo
    const G = parseFloat(g_slider.value); // Nuevo

    // Actualizar etiquetas de valores
    c0_val.textContent = C0.toFixed(0);
    pmc_val.textContent = c.toFixed(2);
    tasa_t_val.textContent = t.toFixed(2);
    t0_val.textContent = T0.toFixed(0);
    tr_val.textContent = TR.toFixed(0);
    i_val.textContent = I.toFixed(0); // Nuevo
    g_val.textContent = G.toFixed(0); // Nuevo

    // Calcular la función de Gasto Agregado (AE)
    // AE = [C0 - c*T0 + c*TR + I + G] + [c*(1-t)]*Y
    
    // Intercepto = Gasto Autónomo (A)
    const intercepto = C0 - (c * T0) + (c * TR) + I + G;
    
    // Pendiente = Propensión Marginal a Gastar (PMG)
    const pendiente = c * (1 - t);

    // Actualizar los textos de las ecuaciones
    simplified_display.textContent = `AE = ${intercepto.toFixed(2)} + ${pendiente.toFixed(2)} * Y`;
    
    // Calcular Ingreso de Equilibrio (Ye)
    // Ye = Intercepto / (1 - Pendiente)
    const Ye = intercepto / (1 - pendiente);
    equilibrium_display.textContent = `Ye = ${Ye.toFixed(2)}`;

    // Generar datos para el gráfico
    const labels_Y = []; 
    const ae_data = []; // Datos de Gasto Agregado (AE)
    const line_45_data = []; 
    
    // Ajustar el rango del gráfico para que siempre incluya el equilibrio
    const max_Y = Math.max(2000, Ye * 1.5); 

    for (let Y = 0; Y <= max_Y; Y += (max_Y / 20)) { // 20 pasos
      labels_Y.push(Y.toFixed(0));
      
      // AE = intercepto + pendiente * Y
      const AE = intercepto + (pendiente * Y);
      ae_data.push(AE);
      
      line_45_data.push(Y);
    }

    // 3. CONFIGURACIÓN Y ACTUALIZACIÓN DEL GRÁFICO
    const chartData = {
      labels: labels_Y,
      datasets: [
        {
          label: 'Línea de 45° (Y=AE)',
          data: line_45_data,
          borderColor: 'rgba(150, 150, 150, 0.6)',
          borderWidth: 2,
          pointRadius: 0,
          borderDash: [5, 5],
        },
        {
          label: 'Gasto Agregado (AE = C+I+G)', // Etiqueta actualizada
          data: ae_data,
          borderColor: 'rgba(217, 0, 7, 1)', // Cambiado a rojo para distinguirlo
          backgroundColor: 'rgba(217, 0, 7, 0.1)',
          borderWidth: 3,
          pointRadius: 0,
          fill: false,
        }
      ]
    };

    const chartOptions = {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        title: {
          display: true,
          text: 'Modelo Renta-Gasto (Cruz Keynesiana)',
          font: { size: 18 }
        },
        tooltip: {
          mode: 'index',
          intersect: false,
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Ingreso (Y)'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Gasto Agregado (AE)'
          },
          beginAtZero: true
        }
      }
    };

    if (!consumptionChart) {
      consumptionChart = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: chartOptions
      });
    } else {
      consumptionChart.data = chartData;
      consumptionChart.options = chartOptions; // Asegurarse de actualizar opciones (para el eje X dinámico)
      consumptionChart.update();
    }
  }

  // 4. EVENT LISTENERS
  const allSliders = [c0_slider, pmc_slider, tasa_t_slider, t0_slider, tr_slider, i_slider, g_slider];
  
  allSliders.forEach(slider => {
    slider.addEventListener('input', updateChart);
  });

  // 5. LLAMADA INICIAL
  updateChart();
});