let price = +prompt('ادخل سعر المنتج');
let quantity = +prompt('ادخل الكميه');

let subtotal = price * quantity;
console.log('السعر الاساسى: ' + subtotal);

if (subtotal >= 1000) {
  console.log('الشحن مجانى');
} else {
  subtotal += 60;
  console.log('السعر بعد الشحن: ' + subtotal);
}

let hasCoupon = confirm('هل لديك كوبون خصم ؟');

if (hasCoupon == true) {
  let coupon = +prompt('ادخل نسبه الخصم');
  subtotal = subtotal - (coupon/100) * subtotal;
  console.log('السعر بعد الخصم:' + subtotal);
} else {
  console.log('لا يوجد لديك كوبونات');
}

let vat = subtotal * (14 / 100);
console.log('سعر الضريبه: ' + subtotal);
subtotal = subtotal + vat;
console.log('السعر الاجمالى: ' + subtotal);
