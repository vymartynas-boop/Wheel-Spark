
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Ratų servisas');
}

function sendContactEmail(data) {
  const recipient = "wheelsspark@gmail.com";

  if (!data || !data.name || !data.email || !data.message) {
    throw new Error("Užpildykite visus laukelius.");
  }

  const name = String(data.name).trim().slice(0, 100);
  const email = String(data.email).trim().slice(0, 150);
  const message = String(data.message).trim().slice(0, 3000);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Patikrinkite el. pašto adresą.");
  }

  if (!name || !message) {
    throw new Error("Užpildykite visus laukelius.");
  }

  MailApp.sendEmail({
    to: recipient,
    replyTo: email,
    subject: "Nauja užklausa iš WHEEL SPARK svetainės",
    body:
      "Nauja žinutė iš svetainės WHEEL SPARK\n\n" +
      "Vardas: " + name + "\n" +
      "El. paštas: " + email + "\n\n" +
      "Žinutė:\n" + message
  });

  return "Žinutė sėkmingai išsiųsta!";
}
