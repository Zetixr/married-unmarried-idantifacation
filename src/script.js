const users = [
  { id: 1, name: "Abdulla", surname: "Abdullayev", age: 25, address: "г. Ташкент, М.Улугбекский р-н, ул. Бобура, д. 5" },
  { id: 2, name: "Nodira", surname: "Abdullayeva", age: 22, address: "г. Ташкент, М.Улугбекский р-н, ул. Бобура, д. 5" },
  { id: 3, name: "Shoxrux", surname: "Rustamov", age: 20, address: "г. Ташкент, Чиланзарский р-н, ул. Наматак, д. 1, кв. 25" },
  { id: 4, name: "Hilola", surname: "Rasulova", age: 21, address: "г. Ташкент, Чиланзарский р-н, ул. Джалилова, д. 5, кв. 25" },
  { id: 5, name: "Jalil", surname: "Rasulov", age: 18, address: "г. Ташкент, Чиланзарский р-н, ул. Джалилова, д. 5, кв. 25" },
  { id: 6, name: "Temur", surname: "Qodirov", age: 23, address: "г. Ташкент, Яшнабадский р-н, ул. Сафия, д. 25" },
  { id: 7, name: "Sardor", surname: "Kamolov", age: 20, address: "г. Ташкент, Юнусабадский р-н, 2-й квартал, д. 4, кв. 75" },
  { id: 8, name: "Botir", surname: "Malikov", age: 19, address: "г. Ташкент, Мирабадский р-н, ул. Темурийлар, д. 12" },
  { id: 9, name: "Lola", surname: "Kamolova", age: 24, address: "г. Ташкент, Юнусабадский р-н, 2-й квартал, д. 4, кв. 75" },
  { id: 10, name: "Maftuna", surname: "Farruxova", age: 19, address: "г. Ташкент, Алмазарский р-н, ул. Амира Темура, д. 4, кв. 63" }
];


function getBaseSurname(surname){
  return surname.endsWith("a") ? surname.slice(0, -1) : surname;
}

const marriedUsers = users.filter(user =>
  users.some(other =>
    other.id !== user.id &&
    other.address === user.address && 
    getBaseSurname(other.surname) === getBaseSurname(user.surname)
  )
);

const unMarriedUsers = users.filter(user =>
  !users.some(other =>
    other.id !== user.id &&
    other.address === user.address && 
    getBaseSurname(other.surname) === getBaseSurname(user.surname)
  )
)
console.log(getBaseSurname("Abdullayeva")); // "Abdullayev"
console.log(getBaseSurname("Abdullayev"));  // "Abdullayev"
console.log(getBaseSurname("Kamolova"));    // "Kamolov"
console.log(getBaseSurname("Kamolov"));