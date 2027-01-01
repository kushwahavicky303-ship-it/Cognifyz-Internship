const changeButton = document.querySelector("#changeBackground");
const colourStatus = document.querySelector("#colourStatus");

const backgrounds = [
  { name: "soft blue", value: "#eaf2ff" },
  { name: "soft mint", value: "#e7f7ef" },
  { name: "warm cream", value: "#fff4df" },
  { name: "soft lavender", value: "#f0eaff" }
];

let currentBackground = 0;

changeButton.addEventListener("click", () => {
  currentBackground = (currentBackground + 1) % backgrounds.length;
  const selected = backgrounds[currentBackground];
  document.body.style.backgroundColor = selected.value;
  colourStatus.textContent = `Current background: ${selected.name}`;
});
