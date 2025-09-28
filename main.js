let numArray = [];

document.getElementById("collectNumber").onclick = function () {
  const num = document.getElementById("inputNum").value * 1;
  numArray.push(num);

  document.getElementById("numBox").innerHTML = numArray;
};

/**
 * Tổng các số dương trong mảng
 * Tạo biến tongSoDuong = 0
 * For i in numArray, lấy numArray[i] >0 thì cộng tích lũy vào tongSoDuong
 * Nếu i bé hơn không thì continue qua số khác
 */
// Toán tử 3 ngôi:
// điều kiện ? "dung" : "sai"

function tongSoDuong() {
  let tongSD = 0;
  for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] > 0) {
      tongSD += numArray[i];
      slSoDuong += 1;
    }
  }
  document.getElementById("showTongSoDuong").value = tongSD;
}

/**
 * Đếm có bao nhiêu số dương trong mảng
 */

function demSoDuong() {
  let slSoDuong = 0;
  for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] > 0) {
      slSoDuong++;
    }
  }
  document.getElementById("showDemSoDuong").value = slSoDuong;
}

/**
 * Tìm số nhỏ nhất trong mảng
 */

function minNum() {
  let soNhoNhat = numArray[0];
  for (let i = 1; i < numArray.length; i++) {
    if (numArray[i] < soNhoNhat) {
      soNhoNhat = numArray[i];
    }
  }

  document.getElementById("showMinNum").value = soNhoNhat;
}

/**
 * Tìm số dương nhỏ nhất trong mảng
 */

function minPosNum() {
  let soDuongNhoNhat = null;
  for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] > 0) {
      if (soDuongNhoNhat === null || numArray[i] < soDuongNhoNhat) {
        soDuongNhoNhat = numArray[i];
      }
    }
  }

  document.getElementById("showMinPosNum").value = soDuongNhoNhat;
}

/**
 * 5. Tìm số chẵn cuối cùng trong mảng. Nếu mảng không có giá trị chẵn thì trả về -1.
 */

// document.getElementById("lastPosNum");

function lastEvenNum() {
  let soChanCuoiCung = null;
  for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] % 2 === 0) {
      soChanCuoiCung = numArray[i];
    }
  }
  if (soChanCuoiCung === null) {
    soChanCuoiCung = -1;
  }
  document.getElementById("showLastEvenNum").value = soChanCuoiCung;
}

/**
 * 6. Đổi chỗ 2 giá trị trong mảng theo vị trí (Cho nhập vào 2 vị trí muốn đổi chỗ giá trị).
 */

function showExchangeNum() {
  let vitri1 = document.getElementById("viTri1").value;
  let vitri2 = document.getElementById("viTri2").value;

  // 1. Biến tạm lưu vị trí 1
  let temp = numArray[vitri1];

  // 2. Gán giá trị vị trí 2 cho vị trí 1 | Vị trí 1 nhận giá trị từ vị trí 2
  numArray[vitri1] = numArray[vitri2];

  // 3. Gán lại giá trị ban đầu trên biến tạm vào vị trí 2
  numArray[vitri2] = temp;

  document.getElementById("showDaySo").value = numArray;
}

/**
 * 7. Sắp xếp mảng theo thứ tự tăng dần.
 * Bubble Sort
 */

function listDescNum() {
  for (let i = 0; i < numArray.length - 1; i++) {
    for (let j = i + 1; j < numArray.length; j++) {
      if (numArray[i] > numArray[j]) {
        let temp = numArray[i];
        numArray[i] = numArray[j];
        numArray[j] = temp;
      }
    }
  }
  document.getElementById("showDaySoTangDan").value = numArray;
}

/**
 * 8. Tìm số nguyên tố đầu tiên trong mảng. Nếu mảng không có số nguyên tố thì trả về – 1.
 * Số nguyên tố là số nguyên dương lớn hơn 1 và chỉ có đúng 2 ước số dương: 1 và chính nó. (ước là chia hết cho 1 và chính nó)
 * 2 là số nguyên tố nhỏ nhất
 */

function firstPrimeNum() {
  for (let i = 0; i < numArray.length; i++) {
    let n = numArray[i];

    // Số < 2 không phải là số nguyên tố nên bỏ qua
    if (n >= 2) {
      let isPrime = true; // Tạm cho rằng đây là số nguyên tố

      // Kiểm tra xem n có chia hết cho số nào từ 2 đến n - 1 không
      for (let j = 2; j < n; j++) {
        // Nếu chia hết thì không phải số nguyên tố

        if (n % j === 0) {
          isPrime = false;
          break; // Thoát vòng lặp sớm vì đã biết chắc chắn không phải số nguyên tố
        }
      }
      // Sau khi kiểm tra xong, nếu vẫn là số nguyên tố thì trả về luôn
      //    Khi viết if (isPrime) nó tương đương if (isPrime === true)
      if (isPrime) {
        document.getElementById("showPrimeNum").value = n;
        return;
      }
    }
  }
  document.getElementById("showPrimeNum").value = -1;
}

/**
 * 9. Nhập thêm 1 mảng số thực, tìm xem trong mảng có bao nhiêu số nguyên?
 */

let numArray2 = [];

document.getElementById("collectNumber2").onclick = function () {
  const num = document.getElementById("inputNum2").value * 1;
  numArray2.push(num);

  document.getElementById("numBox2").innerHTML = numArray2;
};

function isInteger() {
  let slInteger = 0;
  for (let i = 0; i < numArray2.length; i++) {
    if (Number.isInteger(numArray2[i])) {
      slInteger += 1;
    }
  }
  document.getElementById("showDemSoNguyen").value = slInteger;
}

/**
 * 10. So sánh số lượng số dương và số lượng số âm xem số nào nhiều hơn.
 */

function compareNevAndPos() {
  let slSoDuong = 0;
  let slSoAm = 0;

  for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] > 0) {
      slSoDuong += 1;
    } else if (numArray[i] < 0) {
      slSoAm += 1;
    }
  }

  if (slSoDuong == slSoAm) {
    document.getElementById("showSoDuongVsSoAm").value = "Số Dương = Số Âm";
  } else if (slSoDuong > slSoAm) {
    document.getElementById("showSoDuongVsSoAm").value = "Số Dương > Số Âm";
  } else if (slSoDuong < slSoAm) {
    document.getElementById("showSoDuongVsSoAm").value = "Số Dương < Số Âm";
  }
}
