function makeBigger() {
  // Make the text larger (24pt)
  const textArea = document.getElementById("textInput");
  textArea.style.fontSize = "24pt";
}

function updateStyle() {
  const textArea = document.getElementById("textInput");
  const fancyRadio = document.getElementById("fancy");

  // Just to confirm the handler runs (can be removed later)
  // alert("Style changed!");

  if (fancyRadio.checked) {
    // FancyShmancy: bold, blue, underlined
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    // BoringBetty: normal styling
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function moo() {
  const textArea = document.getElementById("textInput");
  let text = textArea.value;

  // Uppercase the text
  text = text.toUpperCase();

  // Add "-MOO" to the last word of each sentence
  // Split by '.', treat each chunk as a sentence
  const sentences = text.split(".");

  for (let i = 0; i < sentences.length; i++) {
    let sentence = sentences[i].trim();
    if (sentence.length === 0) continue; // skip empty strings

    // Split sentence into words
    let words = sentence.split(" ");
    // Add "-MOO" to the last word
    const lastIndex = words.length - 1;
    words[lastIndex] = words[lastIndex] + "-MOO";

    // Rebuild the sentence
    sentences[i] = words.join(" ");
  }

  // Put the periods back between sentences
  // Filter out any empty parts to avoid extra dots
  const finalText = sentences
    .filter(s => s.trim().length > 0)
    .join(". ") + ".";

  textArea.value = finalText;
}