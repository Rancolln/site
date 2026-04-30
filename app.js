if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("SW działa"));
}

function sprawdz(kolor) {
  const kod = document.getElementById("kod").value;

  if (kod === "1234" && kolor === "green") {
    alert("OK!");
  } else {
    alert("Źle!");
  }
}