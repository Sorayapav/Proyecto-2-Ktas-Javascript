const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];
console.log(aldeanos[3]);

aldeanos.push("Cervasio");
console.log(aldeanos);

aldeanos[0] = ("Bambina")
console.log(aldeanos);

aldeanos.reverse();
console.log(aldeanos);

const index = aldeanos.indexOf("Narciso");
if (index !== -1) {
  aldeanos.splice(index, 1, "Canela");
}
console.log(aldeanos);


const ultimo = aldeanos[aldeanos.length - 1];
console.log(ultimo);
