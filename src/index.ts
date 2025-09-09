import {IProduct} from "./types/types";

const totalPrice = (prop: IProduct) => {
    return prop.price * (100 - prop.discount)/100 / (prop.isInstallment ? prop.months : 1);
};

const price = totalPrice({ price: 100000, discount: 25, isInstallment: true, months: 12 });
console.log(price); // 6250