let addBtn = document.getElementById("addbtn");
let delBtn = document.getElementById("delbtn");
let crtCount = document.getElementById("create");
let sctCount = document.getElementById("select");
let container = document.querySelector(".circle-container");
let selctedcir = document.querySelectorAll(".circle-red");

let cirCount = 0;
let selCount = 0;

addBtn.addEventListener("click", () => {
  cirCount++;
  crtCount.innerText = cirCount;
  let addCircle = document.createElement("div");
  addCircle.classList.add("circle-green");
  container.append(addCircle);

  addCircle.addEventListener("click", () => {
    let toggle = addCircle.className;
    if (toggle == "circle-green") {
      selCount++;
      sctCount.innerText = selCount;
      addCircle.classList.remove("circle-green");
      addCircle.classList.add("circle-red");
    } else {
      selCount--;
      sctCount.innerText = selCount;
      addCircle.classList.remove("circle-red");
      addCircle.classList.add("circle-green");
    }
  });
  delBtn.addEventListener("click", () => {
    if (addCircle.className == "circle-red") {
      addCircle.remove();
      cirCount = cirCount - selCount;
      crtCount.innerText = cirCount;
      selCount = 0;
      sctCount.innerText = selCount;
    }
  });
});
