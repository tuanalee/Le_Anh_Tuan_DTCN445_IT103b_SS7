let players = [];
function pushPlayer(id, name, position) {
  let playerInfo = id + "-" + name + "-" + position;
  players.push(playerInfo);
}
function printTeamRoster() {
  console.log("Danh sách đội bóng:");

  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");
    let id = parts[0];
    let name = parts[1];
    let position = parts[2];

    console.log((i + 1) + ". Mã: " + id + " | Tên: " + name + " | Vị trí: " + position);
  }
}
let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");

for (let i = 0; i < n; i++) {
  console.log("Nhập cầu thủ " + (i + 1));
  let id;
  let isDuplicate;

  do {
    isDuplicate = false;
    id = prompt("Nhập mã cầu thủ:");

    for (let j = 0; j < players.length; j++) {
      if (players[j].split("-")[0] === id) {
        alert("Mã đã tồn tại, nhập lại!");
        isDuplicate = true;
        break;
      }
    }

  } while (isDuplicate);
  let name;
  do {
    name = prompt("Nhập tên cầu thủ:");
  } while (!name);
  let choice = +prompt(
    "Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):"
  );

  let position = "";
  if (choice == 1) position = "Thủ môn";
  else if (choice == 2) position = "Hậu vệ";
  else if (choice == 3) position = "Tiền vệ";
  else if (choice == 4) position = "Tiền đạo";

  pushPlayer(id, name, position);
}

printTeamRoster();
