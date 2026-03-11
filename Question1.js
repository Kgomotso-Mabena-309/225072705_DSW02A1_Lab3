document.getElementById("Execute").addEventListener("click", function () {
  const sentence = document.getElementById("sentence").value; //Get input from user
  const wordsContainer = document.getElementById("words"); //Contains words
  const wordCountInput = document.getElementById("sent-count"); //Word Count

  //Handles empty input
  if (sentence.trim() === "") {
    alert("Enter a sentence first!");
    return;
  }

  // Removes special characters
  const wordsArray = sentence
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(" ")
    .filter((word) => word.trim().length > 0);

  // Display word count
  wordCountInput.value = `Word Count: ${wordsArray.length}`;
  // Display each word underlined
  wordsContainer.innerHTML = `Words: ${wordsArray.map((word) => `<u>${word}</u>`).join(" ")}`;
});
