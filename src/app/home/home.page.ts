import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButton, IonInput, IonSelect, IonSelectOption
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButton, IonInput, IonSelect, IonSelectOption
  ]
})
export class HomePage {

  // ==========================
  // DATA DARI LOGIN (NAMA)
  // ==========================
  username: string = "";

  constructor(private router: Router) {
    this.username = history.state['username'] || "Pengguna";
  }

  // ==========================
  // 1. OPERASI MATEMATIKA
  // ==========================
  num1: any;
  num2: any;

  hasilTambah: any = null;
  hasilKurang: any = null;
  hasilKali: any = null;
  hasilBagi: any = null;

  hitungOperasi() {
    const a = Number(this.num1);
    const b = Number(this.num2);

    if (isNaN(a) || isNaN(b)) {
      alert("Masukkan angka yang valid!");
      return;
    }

    this.hasilTambah = a + b;
    this.hasilKurang = a - b;
    this.hasilKali = a * b;
    this.hasilBagi = b !== 0 ? (a / b).toFixed(2) : "Tidak bisa dibagi 0";
  }

  // ==========================
  // 2. BERAT BADAN IDEAL
  // ==========================
  tinggi: any;
  gender: any;
  hasilBerat: any = null;

  hitungBeratIdeal() {
    const t = Number(this.tinggi);

    if (!t || !this.gender) {
      alert("Isi tinggi & pilih jenis kelamin!");
      return;
    }

    if (this.gender === "pria") {
      this.hasilBerat = ((t - 100) * 0.9).toFixed(1);
    } else {
      this.hasilBerat = ((t - 100) * 0.85).toFixed(1);
    }
  }

  // ==========================
  // 3. GANJIL GENAP
  // ==========================
  angkaGG: any;
  hasilGG: string = "";

  cekGanjilGenap() {
    const n = Number(this.angkaGG);

    if (isNaN(n)) {
      alert("Masukkan angka!");
      return;
    }

    this.hasilGG = n % 2 === 0 ? "GENAP" : "GANJIL";
  }

  // ==========================
  // 4. BILANGAN PRIMA DARI NIM
  // ==========================
  nim: any;
  batasPrima: number = 0;
  primaList: number[] = [];

  cariPrima() {
    if (!this.nim) {
      alert("Masukkan NIM terlebih dahulu!");
      return;
    }

    const nimStr = String(this.nim);

    if (nimStr.length < 2) {
      alert("NIM minimal 2 digit!");
      return;
    }

    const duaDigit = Number(nimStr.slice(-2));  // contoh 14
    this.batasPrima = duaDigit + 10;            // jadi 24

    this.primaList = [];

    for (let i = 2; i <= this.batasPrima; i++) {
      if (this.isPrima(i)) this.primaList.push(i);
    }
  }

  isPrima(n: number): boolean {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
