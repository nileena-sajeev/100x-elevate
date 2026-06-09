let a= [10, 25, 8, 99, 67];
let l= 0;
let sl= 0;
for (let i = 0; i < a.length; i++) {
    if (a[i] > l) {
        sl= l;
        l= a[i];
    } 
    else if (a[i] > sl && a[i] !== l) {
        sl= a[i];
    }
}
console.log(sl);