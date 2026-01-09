const vehicles = [
  {
    id: 1,
    registrationNo: "ABC123",
    make: "Chevrolet",
    model: "Corvette",
    modelYear: "2015",
    imageUrl: "https://i.postimg.cc/N09fbtKZ/car1.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 2,
    registrationNo: "DEF345",
    make: "Ford",
    model: "Mustang",
    modelYear: "2017",
    imageUrl: "https://i.postimg.cc/Fsy2yyh8/car2.jpg",
    mileage: 48500,
    value: 175000,
  },
  {
    id: 3,
    registrationNo: "GHI678",
    make: "Porsche",
    model: "Alpine",
    modelYear: "1967",
    imageUrl: "https://i.postimg.cc/85xqHwJQ/car3.jpg",
    mileage: 89000,
    value: 175000,
  },
  {
    id: 4,
    registrationNo: "JKL901",
    make: "Mercedes",
    model: "S500",
    modelYear: "2019",
    imageUrl: "https://i.postimg.cc/MHRgrRVc/car4.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 5,
    registrationNo: "MNO902",
    make: "Mercedes",
    model: "AMG",
    modelYear: "2014",
    imageUrl: "https://i.postimg.cc/wj9n01vv/car5.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 6,
    registrationNo: "PGQ123",
    make: "Audi",
    model: "A6",
    modelYear: "2013",
    imageUrl: "https://i.postimg.cc/TYMz57vn/car6.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 7,
    registrationNo: "RST456",
    make: "Volvo",
    model: "V60",
    modelYear: "2013",
    imageUrl: "https://i.postimg.cc/s2XqCb5C/car15.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 8,
    registrationNo: "UVX789",
    make: "Volvo",
    model: "XC40",
    modelYear: "2013",
    imageUrl: "https://i.postimg.cc/rwJ2kSbx/car8.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 9,
    registrationNo: "YZA012",
    make: "Volvo",
    model: "V40",
    modelYear: "2013",
    imageUrl: "https://i.postimg.cc/g0t9wGG0/car9.jpg",
    mileage: 25000,
    value: 175000,
  },
  {
    id: 10,
    registrationNo: "BAC013",
    make: "Audi",
    model: "A6",
    modelYear: "2018",
    imageUrl: "https://i.postimg.cc/FRYM3wKV/car10.jpg",
    mileage: 25000,
    value: 175000,
  },
];
 
const list = document.querySelector("#vehicle-list");

function initApp(){
    for(let vehicle of vehicles){
        console.log(vehicle.make, vehicle.model);
        let item = `<div>${vehicle.make} ${vehicle.model} ${vehicle.modelYear}</div>`
        list.insertAdjacentHTML("beforeend", item);
    }
};

document.addEventListener("DOMContentLoaded", initApp);