/**
 * 
 * Buatlah sebuah logika untuk menampilkan jam buka toko secara otomatis
 * 
 * Jika nilai kurang dari 79 maka score adalah D
 * Jika nilai 70-80 maka score adalah C
 * Jika nilai 81-90 maka score adalah B
 * Jika nilai 91-100 maka score adalah A
 * 
 * 
 */

const nilai = 91;

if (nilai >= 91) {
    console.log("Score A");
} else if (nilai >= 81) {
    console.log("Score B");
} else if (nilai >= 70) {
    console.log("Score C");
} else {
    console.log("Score D");
}