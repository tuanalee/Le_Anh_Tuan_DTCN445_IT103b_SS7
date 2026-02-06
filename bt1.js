let playerIds = [];
let playerPositions = [];

function printTeamRoster() {
  console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ):");

  for (let i = 0; i < playerIds.length; i++) {
    console.log((i + 1) + ". " + playerIds[i] + " - " + playerPositions[i]);
  }
}

function findPlayersByPosition(position) {
  let arrIndex = [];

  for (let i = 0; i < playerPositions.length; i++) {
    if (playerPositions[i] == position) {
      arrIndex.push(i);
    }
  }

  return arrIndex;
}

let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");

for (let i = 0; i < n; i++) {
  console.log("Nhập cầu thủ " + (i + 1));

  let id;
  do {
    id = prompt("Mã cầu thủ:");
    if (playerIds.includes(id)) {
      alert("Mã đã tồn tại, nhập lại!");
    }
  } while (playerIds.includes(id));

  playerIds.push(id);

  let choice = +prompt(
    "Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):"
  );

  let position = "";
  if (choice == 1) position = "Thủ môn";
  else if (choice == 2) position = "Hậu vệ";
  else if (choice == 3) position = "Tiền vệ";
  else if (choice == 4) position = "Tiền đạo";

  playerPositions.push(position);
}

let findChoice = +prompt(
  "Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo):"
);

let findPosition = "";
if (findChoice == 1) findPosition = "Thủ môn";
else if (findChoice == 2) findPosition = "Hậu vệ";
else if (findChoice == 3) findPosition = "Tiền vệ";
else if (findChoice == 4) findPosition = "Tiền đạo";

printTeamRoster();


let result = findPlayersByPosition(findPosition);

console.log("Số cầu thủ ở vị trí " + findPosition + ": " + result.length);
console.log("Các chỉ số cầu thủ ở vị trí " + findPosition + ": " + result.join(", "));
