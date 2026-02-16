const examData = [
  { roll: "23F21A3201", name: "BOYA ADARSH", class: "CSD", room: "VKSR BLOCK - 101", seat: "1" },
  { roll: "23F21A3202", name: "JUTURU ANANTHA SAI KUMAR REDDY", class: "CSD", room: "VKSR BLOCK - 101", seat: "2" },
  { roll: "23F21A3203", name: "SHAIK MOHAMMAD ARIF", class: "CSD", room: "VKSR BLOCK - 101", seat: "3" },
  { roll: "23F21A3204", name: "ONTEDDU BRUNDA", class: "CSD", room: "VKSR BLOCK - 101", seat: "4" },
  { roll: "23F21A3205", name: "MUPPAGOWNI CHANDRA MOHAN GOWD", class: "CSD", room: "VKSR BLOCK - 101", seat: "5" },
  { roll: "23F21A3206", name: "P CHANDRA SHEKAR", class: "CSD", room: "VKSR BLOCK - 101", seat: "6" },
  { roll: "23F21A3207", name: "GAJULA CHANDRIKA", class: "CSD", room: "VKSR BLOCK - 101", seat: "7" },
  { roll: "23F21A3208", name: "DEGALA CHARAN KUMAR", class: "CSD", room: "VKSR BLOCK - 101", seat: "8" },
  { roll: "23F21A3209", name: "SHAIK DADA KHALINDAR", class: "CSD", room: "VKSR BLOCK - 101", seat: "9" },
  { roll: "23F21A3210", name: "G DAKSHAYANI", class: "CSD", room: "VKSR BLOCK - 101", seat: "10" },
  { roll: "23F21A3211", name: "EDIGA DHAKSHITHANJALI", class: "CSD", room: "VKSR BLOCK - 101", seat: "11" },
  { roll: "23F21A3212", name: "KOLLAMMA DINAKAR", class: "CSD", room: "VKSR BLOCK - 101", seat: "12" },
  { roll: "23F21A3213", name: "BOYA GAYATRI", class: "CSD", room: "VKSR BLOCK - 101", seat: "13" },
  { roll: "23F21A3216", name: "NAGARI JAGAN BABU", class: "CSD", room: "VKSR BLOCK - 101", seat: "14" },
  { roll: "23F21A3218", name: "MAMUDURU KEERTHANA ANGEL", class: "CSD", room: "VKSR BLOCK - 101", seat: "15" },
  { roll: "23F21A3219", name: "KAMMARALAKSHMI SANTHOSH", class: "CSD", room: "VKSR BLOCK - 101", seat: "16" },
  { roll: "23F21A3220", name: "BASINENI LAVANYA", class: "CSD", room: "VKSR BLOCK - 101", seat: "17" },
  { roll: "23F21A3221", name: "GONDIREDDY MAHESWARA REDDY", class: "CSD", room: "VKSR BLOCK - 101", seat: "18" },
  { roll: "23F21A3222", name: "POLIKA MANI SAI", class: "CSD", room: "VKSR BLOCK - 101", seat: "19" },
  { roll: "23F21A3223", name: "MUPPAGOWNI MEENAKSHI", class: "CSD", room: "VKSR BLOCK - 101", seat: "20" },
  { roll: "23F21A3224", name: "VENNAPUSA NAMITHA", class: "CSD", room: "VKSR BLOCK - 101", seat: "21" },
  { roll: "23F21A3225", name: "CHINNAVOTURU NARASIMHA", class: "CSD", room: "VKSR BLOCK - 101", seat: "22" },
  { roll: "23F21A3226", name: "KALAMORAM NIKHITHA", class: "CSD", room: "VKSR BLOCK - 101", seat: "23" },
  { roll: "23F21A3227", name: "SHAIK NOOR MOHAMMAD AMAN", class: "CSD", room: "VKSR BLOCK - 101", seat: "24" },
  { roll: "23F21A3228", name: "SAGILI NOVAH SWARAJ", class: "CSD", room: "VKSR BLOCK - 102", seat: "1" },
  { roll: "23F21A3229", name: "AVALA PHANEENDRA", class: "CSD", room: "VKSR BLOCK - 102", seat: "2" },
  { roll: "23F21A3230", name: "TALARI POOJITHA", class: "CSD", room: "1VKSR BLOCK - 102", seat: "3" },
  { roll: "23F21A3231", name: "CHITTEM PRANATHI REDDY", class: "CSD", room: "VKSR BLOCK - 102", seat: "4" },
  { roll: "23F21A3232", name: "MALLAKALUVA PRERITHA", class: "CSD", room: "VKSR BLOCK - 102", seat: "5" },
  { roll: "23F21A3233", name: "BALACHENNIGARI RAJESH", class: "CSD", room: "VKSR BLOCK - 102", seat: "6" },
  { roll: "23F21A3234", name: "VALASANI RUPA NANDINI", class: "CSD", room: "VKSR BLOCK - 102", seat: "7" },
  { roll: "23F21A3235", name: "MUGALAPALLI SAI THARUN KUMAR", class: "CSD", room: "VKSR BLOCK - 102", seat: "8" },
  { roll: "23F21A3236", name: "SOBHALA SAI PRANEETH", class: "CSD", room: "VKSR BLOCK - 102", seat: "9" },
  { roll: "23F21A3237", name: "DUDEKULA SAMEERA", class: "CSD", room: "VKSR BLOCK - 102", seat: "10" },
  { roll: "23F21A3238", name: "CHAKALI SANDEEP KUMAR", class: "CSD", room: "VKSR BLOCK - 102", seat: "11" },
  { roll: "23F21A3239", name: "NAGADANI SASI KUMAR", class: "CSD", room: "VKSR BLOCK - 102", seat: "12" },
  { roll: "23F21A3241", name: "PULI SHYAM", class: "CSD", room: "VKSR BLOCK - 102", seat: "13" },
  { roll: "23F21A3242", name: "K SHYAM", class: "CSD", room: "VKSR BLOCK - 102", seat: "14" },
  { roll: "23F21A3243", name: "PALABANDLA SIDDARTH CHOWDARY", class: "CSD", room: "VKSR BLOCK - 102", seat: "15" },
  { roll: "23F21A3244", name: "DUDEKULA SIDDU", class: "CSD", room: "VKSR BLOCK - 102", seat: "16" },
  { roll: "23F21A3246", name: "YAKKALURI SIVA SANTHOSH", class: "CSD", room: "VKSR BLOCK - 102", seat: "17" },
  { roll: "23F21A3247", name: "APPARASCHERUVU SNEHAJA", class: "CSD", room: "VKSR BLOCK - 102", seat: "18" },
  { roll: "23F21A3248", name: "TADUTURI SREELEKHA", class: "CSD", room: "VKSR BLOCK - 102", seat: "19" },
  { roll: "23F21A3249", name: "GOLLAPALLI SREENIVASULU", class: "CSD", room: "VKSR BLOCK - 102", seat: "20" },
  { roll: "23F21A3250", name: "ATTAR SUMIYA", class: "CSD", room: "VKSR BLOCK - 102", seat: "21" },
  { roll: "23F21A3251", name: "TABISALA SUSMA", class: "CSD", room: "VKSR BLOCK - 102", seat: "22" },
  { roll: "23F21A3252", name: "PUTTAPARTHI TANUJ", class: "CSD", room: "VKSR BLOCK - 102", seat: "23" },
  { roll: "23F21A3253", name: "VELURU TEJASWINI", class: "CSD", room: "VKSR BLOCK - 102", seat: "24" },
  { roll: "23F21A3254", name: "SHAIK MOHAMMAD THANVEER", class: "CSD", room: "MAIN BLOCK - 201", seat: "1" },
  { roll: "23F21A3255", name: "KANDULA UDAY RAMANATH REDDY", class: "CSD", room: "MAIN BLOCK - 201", seat: "2" },
  { roll: "23F21A3256", name: "DUDEKULA UMMUL KHAIR", class: "CSD", room: "MAIN BLOCK - 201", seat: "3" },
  { roll: "23F21A3257", name: "BACCHU VANI SREE", class: "CSD", room: "MAIN BLOCK - 201", seat: "4" },
  { roll: "23F21A3258", name: "KAYALA VENKATA SAI SWETHA", class: "CSD", room: "MAIN BLOCK - 201", seat: "5" },
  { roll: "23F21A3259", name: "VELPULA VENKATA SANJAY", class: "CSD", room: "MAIN BLOCK - 201", seat: "6" },
  { roll: "23F21A3260", name: "CHERKUTHOTAPALLI VENUGOPAL", class: "CSD", room: "MAIN BLOCK - 201", seat: "7" },
  { roll: "23F21A3261", name: "CHAKALI VENUMADHAV", class: "CSD", room: "MAIN BLOCK - 201", seat: "8" },
  { roll: "23F21A3262", name: "SANE VINAY KUMAR", class: "CSD", room: "MAIN BLOCK - 201", seat: "9" },
  { roll: "23F21A3263", name: "THAVISHALA VISHNU VARDAN REDDY", class: "CSD", room: "MAIN BLOCK - 201", seat: "10" },
  { roll: "23F21A3264", name: "DHARMAVARAM VYSHNAVI", class: "CSD", room: "MAIN BLOCK - 201", seat: "11" },
  { roll: "23F21A3265", name: "CHINTHA YALLAMMA", class: "CSD", room: "MAIN BLOCK - 201", seat: "12" },
  { roll: "23F21A3266", name: "KAPU YAMUNA", class: "CSD", room: "MAIN BLOCK - 201", seat: "13" },
  { roll: "24F25A3201", name: "DUDEKULA ASIF BHASHA", class: "CSD", room: "MAIN BLOCK - 201", seat: "14" },
  { roll: "24F25A3202", name: "CHETTEMREDDY BHARATHSIMHA REDDY", class: "CSD", room: "MAIN BLOCK - 201", seat: "15" },
  { roll: "24F25A3203", name: "UPPARA PRAVEEN KUMAR", class: "CSD", room: "MAIN BLOCK - 201", seat: "16" },
  { roll: "24F25A3204", name: "SHAIK SAHIL", class: "CSD", room: "MAIN BLOCK - 201", seat: "17" },
  { roll: "24F25A3205", name: "GITHAIAHGARI SREENIVASULU REDDY", class: "CSD", room: "MAIN BLOCK - 201", seat: "18" },
  { roll: "24F25A3206", name: "NARA YASWITHA REDDY", class: "CSD", room: "MAIN BLOCK - 201", seat: "19" }
];

function searchSeating() {
  const roll = document.getElementById("rollInput").value.trim();
  const resultBox = document.getElementById("resultBox");
  const errorMsg = document.getElementById("errorMsg");

  resultBox.style.display = "none";
  errorMsg.textContent = "";

  if (!roll) {
    errorMsg.textContent = "Please enter roll number";
    return;
  }

  const student = examData.find(s => s.roll === roll);

  if (student) {
    document.getElementById("resRoll").textContent = student.roll;
    document.getElementById("resName").textContent = student.name;
    document.getElementById("room").textContent = student.room;
    document.getElementById("seat").textContent = student.seat;
    resultBox.style.display = "block";
  } else {
    errorMsg.textContent = "Roll number not found";
  }
}

function handleEnter(event) {
  if (event.key === "Enter") {
    searchSeating();
  }
}