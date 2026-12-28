// gps_forzado.js — Captura GPS Inteligente (Alta Precisión -> Respaldo Red/Wi-Fi -> Puente APK)
function obtenerPosicionSegura(onOk, onErr) {
  if (!navigator.geolocation) {
    if (onErr) onErr('Dispositivo sin soporte GPS.');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => onOk(pos),
    () => {
      navigator.geolocation.getCurrentPosition(
        pos2 => onOk(pos2),
        err2 => {
          if (onErr) onErr('Activá la Ubicación/GPS en el navegador y recargá la página.');
        },
        { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 }
      );
    },
    { enableHighAccuracy: true, timeout: 6000, maximumAge: 10000 }
  );
}
