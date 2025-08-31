document.getElementById("hert-icon").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon2").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon3").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon4").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon5").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon6").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon7").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon8").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});
document.getElementById("hert-icon9").addEventListener("click", function (e) {
  e.preventDefault();

  let loveDisplay = document.getElementById("love-count");

  let loveCountInt = parseInt(loveDisplay.innerText);

  loveCountInt++;

  loveDisplay.innerText = loveCountInt;
});



function getElement(id) {
  return document.getElementById(id);
}

getElement("card-contain").addEventListener("click", function (e) {
  if (e.target.className.includes("cart-btn")) {
    const coinCount = document.getElementById("coin-count").innerText;
    const countInt = parseInt(coinCount);
    countFi = countInt - 20;
    if (countInt < 20) {
      alert("you don't have enough coins to continue");
      return;
    }
    getElement("coin-count").innerText = countFi;

    const cartButton = e.target;
    const cardData =
      cartButton.parentNode.parentNode.children[0].children[1].innerText;
    const cardTitle =
      cartButton.parentNode.parentNode.children[0].children[3].innerText;

    const final = cardData + "\n" + cardTitle;
    alert(final);

    const historyData = e.target;
    const historyName =
      historyData.parentNode.parentNode.children[0].children[1].innerText;
    const historyNumber =
      historyData.parentNode.parentNode.children[0].children[3].innerText;
    let now = new Date();
    let time = now.toLocaleTimeString();

    const callH = getElement("call-his");

    const newCart = document.createElement("div");
    newCart.innerHTML = `
    <div class="  bg-gray-200 rounded-xl flex gap-3 p-4">
                  <div class="">
                    <h2 class="font-bold">${historyName}</h2>
                    <h2 class="">${historyNumber} Tk</h2>
                    
                  </div>
                  <span> ${time}</span>
            </div>
    `;

    callH.append(newCart);
    document.getElementById("clear-btn").addEventListener("click", function () {
      e.preventDefault();
      newCart.innerText = "";
    });
  }
});

document.getElementById("card-contain").addEventListener("click", function (e) {
  if (e.target.className.includes("copy-btn")) {
    let countCop = document.getElementById("count-copy");
    let copyCountint = parseInt(countCop.innerText);
    copyCountint = copyCountint + 1;
    countCop.innerText = copyCountint;

    const numberClip = e.target.parentNode.parentNode.children[0].children[3].innerText;
    
    navigator.clipboard.writeText(numberClip)
      .then(() => {
        alert("Copied: " + numberClip);
      });
  }
});


