// 1. Eng qimmat product
function getMostExpensive(arr) {
  let max = arr[0];
  for (let item of arr) {
    if (item.price > max.price) {
      max = item;
    }
  }
  return max;
}

// 2. Category bo‘yicha filter
function filterByCategory(arr, category) {
  return arr.filter((item) => item.category === category);
}

// 3. Barcha price yig‘indisi
function getTotalPrice(arr) {
  let sum = 0;
  for (let item of arr) {
    sum += item.price;
  }
  return sum;
}

// 4. Yangi product qo‘shish
function addProduct(arr, newProduct) {
  let maxId = 0;
  for (let item of arr) {
    if (item.id > maxId) {
      maxId = item.id;
    }
  }
  newProduct.id = maxId + 1;
  arr.push(newProduct);
  return arr;
}

// 5. Chegirma berish
function applyDiscount(arr, percent) {
  return arr.map((item) => {
    return {
      ...item,
      price: item.price - (item.price * percent) / 100,
    };
  });
}

// 6. Faqat namelar
function getNames(arr) {
  return arr.map((item) => item.name);
}

// 7. Active userlar
function getActiveUsers(arr) {
  return arr.filter((user) => user.isActive);
}

// 8. Eng yoshi katta user
function getOldestUser(arr) {
  return arr.sort((a, b) => b.age - a.age)[0];
}

// 9. Hammasini active qilish
function makeAllActive(arr) {
  return arr.map((user) => {
    return {
      ...user,
      isActive: true,
    };
  });
}

// 10. Yangi user qo‘shish
function addUser(arr, newUser) {
  let maxId = 0;
  for (let user of arr) {
    if (user.id > maxId) {
      maxId = user.id;
    }
  }
  newUser.id = maxId + 1;
  arr.push(newUser);
  return arr;
}
