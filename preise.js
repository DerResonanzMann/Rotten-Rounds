// Preise in Marken: steigen, starke Sachen kosten vier Stellen. Eigene Datei, damit sich ziele.js und spezkos.js nicht im Kreis laden
export const teuer=p=>{const v=p<=50?p*2:p<=200?100+(p-50)*3.33:p<=400?600+(p-200)*3:1200+(p-400),s=v<1000?10:50;return Math.round(v/s)*s};
