let nama = "";
let angka1;
let angka2;
let skor = 0;
let nyawa = 3;

const tampilNama = document.getElementById("namaPemain");
const tampilSoal = document.getElementById("soal");
const tampilSkor = document.getElementById("skor");
const tampilNyawa = document.getElementById("nyawa");
const pesan = document.getElementById("pesan");

function buatSoal() {
    angka1 = Math.floor(Math.random() * 20) + 1;
    angka2 = Math.floor(Math.random() * 20) + 1;

    tampilSoal.innerText = angka1 + " + " + angka2 + " = ?";
}

document.getElementById("btnNama").addEventListener("click", function(){

    nama = prompt("Masukkan nama anda");

    if(nama != null && nama != ""){
        tampilNama.innerText = "Pemain : " + nama;
    }

});

document.getElementById("btnUbah").addEventListener("click", function(){

    let namaBaru = prompt("Masukkan nama baru");

    if(namaBaru != null && namaBaru != ""){
        nama = namaBaru;
        tampilNama.innerText = "Pemain : " + nama;
    }

});

document.getElementById("btnMulai").addEventListener("click", function(){

    if(nama == ""){
        alert("Masukkan nama terlebih dahulu");
        return;
    }

    buatSoal();
    pesan.innerText = "Game dimulai";
});

document.getElementById("btnCek").addEventListener("click", function(){

    let isiJawaban = document.getElementById("jawaban").value;
    let benar = angka1 + angka2;

    if(isiJawaban == ""){
        alert("Masukkan jawaban terlebih dahulu");
        return;
    }

    if(parseInt(isiJawaban) == benar){

        skor = skor + 10;

        pesan.innerText = "Jawaban Benar";

    }else{

        nyawa--;

        pesan.innerText = "Jawaban Salah";
    }

    tampilSkor.innerText = "Skor : " + skor;
    tampilNyawa.innerText = "Nyawa : " + nyawa;

    document.getElementById("jawaban").value = "";

    if(nyawa == 0){
        alert("Game Over\nSkor Akhir : " + skor);

        tampilSoal.innerText = "Permainan Selesai";
        return;
    }

    buatSoal();

});

document.getElementById("btnReset").addEventListener("click", function(){

    skor = 0;
    nyawa = 3;

    tampilSkor.innerText = "Skor : 0";
    tampilNyawa.innerText = "Nyawa : 3";

    pesan.innerText = "";
    tampilSoal.innerText = "Tekan Mulai Game";

    document.getElementById("jawaban").value = "";
});