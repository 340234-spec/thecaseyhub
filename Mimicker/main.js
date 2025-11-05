const input = document.getElementById("inp");
const output = document.getElementById("hi");

input.addEventListener("input", function () {
    output.innerText = input.value;
});
