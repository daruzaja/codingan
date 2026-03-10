const message = `From : Daruz\nTo   : Vania\nAku sayang banget sama kamu, mungkin lebih dari yang bisa aku ungkapin. \n\nAku tidak akan pernah ninggalin kamu, dalam keadaan apa pun.\nKalau kamu capek, butuh tempat cerita, atau cuma pengen didengar, aku selalu ada di sini.\n\nBuat aku kamu itu rumah, tempat di mana hati aku selalu ingin pulang. \nApa pun yang terjadi aku mau kita selalu berjuang bareng yaa.\n\nI love you so much, and I'm \nthankful every day that you're\nmine.`;
function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }
    typeWriter();
  }, 600);
}