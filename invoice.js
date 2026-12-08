// نمسك عناصر الصفحة
const nameBox   = document.getElementById("itemName");
const qtyBox    = document.getElementById("itemQty");
const priceBox  = document.getElementById("itemPrice");
const errorMsg  = document.getElementById("errorMsg");
const itemsBody = document.getElementById("itemsBody");
const totalSpan = document.getElementById("total");

let total = 0;

// عند ضغط الزر نفّذ addItem
document.getElementById("addBtn").addEventListener("click", addItem);

function addItem() {
  // 1) اقرأ
  const name  = nameBox.value.trim();
  const qty   = Number(qtyBox.value);
  const price = Number(priceBox.value);
  errorMsg.textContent = "";

  // 2) افحص
  if (name === "") {
    errorMsg.textContent = "اكتب اسم الصنف";
    return;
  }

  if (name.length < 2) {
    errorMsg.textContent = "اسم الصنف يجب ان يكون حرفين او أكثر";
    return;
  }
    

  if (!Number.isInteger(qty) || qty <= 0) {
    errorMsg.textContent = "الكمية يجب أن تكون عددًا صحيحًا أكبر من صفر";
    return;
  }


    if (qty > 1000) {
    errorMsg.textContent = "الكمية يجب ان لا تتجاوز 1000 وحدة";
    return;
  }
  if (!Number.isFinite(price) || price <= 0) {
    errorMsg.textContent = "السعر يجب أن يكون أكبر من صفر";
    return;
  }

  // 3) احسب
  const lineTotal = qty * price;
  total += lineTotal;

  // 4) اعرض
  const row = itemsBody.insertRow();
  for (const value of [name, qty, price.toFixed(2), lineTotal.toFixed(2)]) {
    row.insertCell().textContent = value;
  }
  totalSpan.textContent = total.toFixed(2);

  // جهّز للصنف التالي
  nameBox.value = "";
  qtyBox.value = "";
  priceBox.value = "";
  nameBox.focus();
}

// عند ضغط الزر نفّذ delLastRowBtn
document.getElementById("delLastRowBtn").addEventListener("click", delLastRowBtn);
function delLastRowBtn() {
  // لو لا توجد صفوف فلا شيء يُمسح
  if (itemsBody.rows.length === 0) {
    return;
  }

  // اقرأ قيمة آخر صف قبل مسحه
  const lastRow   = itemsBody.rows[itemsBody.rows.length - 1];
  const lastValue = Number(lastRow.cells[3].textContent);

  total = total - lastValue;
  itemsBody.deleteRow(-1);

  // لو أصبح الجدول فارغًا نصفّر الإجمالي تمامًا
  if (itemsBody.rows.length === 0) {
    total = 0;
  }

  totalSpan.textContent = total.toFixed(2);
}
  
  
