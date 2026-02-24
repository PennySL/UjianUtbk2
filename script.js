const tombol = document.getElementById("submitBtn");
const answerInput = document.getElementById("answerInput");

tombol.addEventListener("click", function () {
  const jawaban = answerInput.value.trim().toLowerCase();

  if (jawaban === "will you be my girlfriend") {
    window.location.href = "https://ujian-utbk3.vercel.app/";
  } else {
    alert("Coba lagi sayangkuu");
  }
});