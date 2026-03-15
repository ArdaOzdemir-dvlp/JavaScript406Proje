/////////////////// DEĞİŞKENLER ///////////////////

let s1, s2, sonuc
let islemSonucu = 0, sayac = 0
let dogrulama = false
let yazdir = ""
let sayilar = []
let katsayiGirisiKontrol = true, bolenGirisiKontrol = false, sayiGirisiKontrol = false

/////////////////// DÖRT İŞLEM ve TEMEL MATEMATİK ///////////////////

// TOPLAMA

function toplama() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "TOPLAMA (+)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = topla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "1. Toplanan"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " + "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "2. Toplanan"
  icerik.appendChild(s2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      topla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      topla()
    }
  })
  s1.focus()
}

function topla() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen her iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Number(s1.value) + Number(s2.value)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// ÇIKARMA

function cikarma() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ÇIKARMA (-)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = cikar
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Eksilen"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " - "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 8px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Çıkan"
  icerik.appendChild(s2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5.1px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      cikar()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      cikar()
    }
  })
  s1.focus()
}

function cikar() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen her iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Number(s1.value) - Number(s2.value)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// ÇARPMA

function carpma() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ÇARPMA (×)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = carp
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "1. Çarpan"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " × "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "2. Çarpan"
  icerik.appendChild(s2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      carp()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      carp()
    }
  })
  s1.focus()
}

function carp() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen her iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Number(s1.value) * Number(s2.value)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// BÖLME

function bolme() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "BÖLME (÷)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = bol
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Bölünen"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " ÷ "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.5px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Bölen"
  icerik.appendChild(s2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  const span = document.createElement("span")
  span.style.marginLeft = "3%"
  span.textContent = " "
  icerik.appendChild(span)

  kalan = document.createElement("span")
  kalan.id = "kalan"
  icerik.appendChild(kalan)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      bol()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      bol()
    }
  })
  s1.focus()
}

function bol() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen her iki sayıyı da girin!"
    return
  }
  else if (Number(s2.value) === 0) {
    sonuc.textContent = "Geçersiz İşlem: Sıfıra bölünemez!"
    s2.focus()
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Number(s1.value) / Number(s2.value)
    sonuc.textContent = islemSonucu
    kalan.style.margin = "0 0px"
    islemSonucu = Number(s1.value) % Number(s2.value)
    kalan.textContent = " (Kalan = " + islemSonucu + ")"
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}


// ÜS ALMA

function usAlma() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ÜS ALMA (ⁿ)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = usAl
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " ^ "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 6.5px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Üs (Kuvvet)"
  icerik.appendChild(s2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      usAl()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      usAl()
    }
  })
  s1.focus()
}

function usAl() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen her iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Math.pow(Number(s1.value), Number(s2.value))
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// KAREKÖK

function karekokAlma() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "KAREKÖK ALMA (√)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = kokAl
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }  
    if (event.key === "Enter") {
      kokAl()
    }
  })
}

function kokAl() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value < 0) {
    sonuc.textContent = "Geçersiz İşlem: Negatif sayının karekökü gerçek değil!"
    return
  }
  else {
    islemSonucu = Math.sqrt(Number(s1.value))
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// MUTLAK DEĞER

function mutlakDeger() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "MUTLAK DEĞER |x|"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = mtlkDeger
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      mtlkDeger()
    }
  })
}

function mtlkDeger() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = 0
    islemSonucu = Math.abs(Number(s1.value))
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// FAKTÖRİYEL

function faktoriyel() {
  islemSonucu = 0

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "FAKTÖRİYEL (!)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = faktoriyelHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      faktoriyelHesapla()
    }
  })
}

function faktoriyelHesapla() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value < 0) {
    sonuc.textContent = "Geçersiz İşlem: Negatif sayının faktöriyeli yok!"
    return
  }
  else if (s1.value > 999999999) {
    sonuc.textContent = "Geçersiz İşlem: Sayı çok büyük!" //Sitenin çökmesini engellemek için sayı sınırı getirdim.
    return
  }
  else {
    islemSonucu = 1
    for (let i = s1.value; i >= 1; i--) {
      islemSonucu *= i
    }
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s1.focus()
}

/////////////////// İSTATİSTİK ve SAYISAL İŞLEMLER ///////////////////

// ORTALAMA

function ortalama() {
  islemSonucu = 0
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ORTALAMA"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = ortalamaEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = ortalamaHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = ortalamaGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      ortalamaEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      ortalamaHesapla()
    }
    if (event.key === "*") {
      ortalamaGeriAl()
    }
  })
}

function ortalamaEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    ortalamaHesapla()
  }
}
  
function ortalamaHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    ortalamaEkle()
  }
  else {
    sayilar.forEach(sayi => {
      islemSonucu += sayi
    })

    sonuc.textContent = (islemSonucu / sayac)
    ekleSayi.textContent += " = " + islemSonucu
  }
  islemSonucu = 0
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function ortalamaGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

// MAKSİMUM DEĞER

function maxDeger() {
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "MAKSİMUM DEĞER"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = maxEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = maxDegerHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = maxGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      maxEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      maxDegerHesapla()
    }
    if (event.key === "*") {
      maxGeriAl()
    }
  })
}

function maxEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    maxDegerHesapla()
  }
}
  
function maxDegerHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    maxEkle()
  }
  else {
    sonuc.textContent = Math.max(...sayilar)
    ekleSayi.textContent += " = " + Math.max(...sayilar)
  }
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function maxGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

// MİNİMUM DEĞER

function minDeger() {
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "MİNİMUM DEĞER"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = minEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = minDegerHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = minGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      minEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      minDegerHesapla()
    }
    if (event.key === "*") {
      minGeriAl()
    }
  })
}

function minEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    minDegerHesapla()
  }
}
  
function minDegerHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    minEkle()
  }
  else {
    sonuc.textContent = Math.min(...sayilar)
    ekleSayi.textContent += " = " + Math.min(...sayilar)
  }
  sayac = 0
  sayilar = []
}

function minGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.value = ""
  s1.focus()
}

// SAYILARIN TOPLAMI

function sayilarinToplami() {
  islemSonucu = 0
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "SAYILARIN TOPLAMI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = sayilarinToplamiEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = sayilarinToplamiHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = sayilarinToplamiGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      sayilarinToplamiEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      sayilarinToplamiHesapla()
    }
    if (event.key === "*") {
      sayilarinToplamiGeriAl()
    }
  })
}

function sayilarinToplamiEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    sayilarinToplamiHesapla()
  }
}
  
function sayilarinToplamiHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    sayilarinToplamiEkle()
  }
  else {
    sayilar.forEach(sayi => {
      islemSonucu += sayi
    })

    sonuc.textContent = islemSonucu
    ekleSayi.textContent += " = " + islemSonucu
  }
  islemSonucu = 0
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function sayilarinToplamiGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

// SAYILARIN ÇARPIMI

function sayilarinCarpimi() {
  islemSonucu = 1
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "SAYILARIN ÇARPIMI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = sayilarinCarpimiEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = sayilarinCarpimiHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = sayilarinCarpimiGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      sayilarinCarpimiEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      sayilarinCarpimiHesapla()
    }
    if (event.key === "*") {
      sayilarinCarpimiGeriAl()
    }
  })
}

function sayilarinCarpimiEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " × (" + sayilar[i] + ") "
      else
        yazdir += " × " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    sayilarinCarpimiHesapla()
  }
}
  
function sayilarinCarpimiHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    sayilarinCarpimiEkle()
  }
  else {
    sayilar.forEach(sayi => {
      islemSonucu *= sayi
    })

    sonuc.textContent = islemSonucu
    ekleSayi.textContent += " = " + islemSonucu  
  }
  islemSonucu = 1
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function sayilarinCarpimiGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " × (" + sayilar[i] + ") "
      else
        yazdir += " × " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

// MEDYAN

function medyan() {
  islemSonucu = 0
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "MEDYAN (ORTANCA SAYI)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = medyanEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = medyanHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = medyanGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      medyanEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      medyanHesapla()
    }
    if (event.key === "*") {
      medyanGeriAl()
    }
  })
}

function medyanEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    medyanHesapla()
  }
}
  
function medyanHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== "") {
    dogrulama = true
    medyanEkle()
  }
  else {
    sayilar.forEach(sayi => {
      islemSonucu += sayi
    })
    sayilar.sort((a, b) => a - b)
    if (sayac % 2 == 0)
      islemSonucu = (sayilar[sayac / 2 - 1] + sayilar[sayac / 2]) / 2
    else
      islemSonucu = sayilar[(sayac - 1) / 2]
    sonuc.textContent = islemSonucu
    ekleSayi.textContent += " = " + islemSonucu
  }
  islemSonucu = 0
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function medyanGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

// STANDART SAPMA

function sapma() {
  islemSonucu = 0
  sayac = 0
  sayilar = []

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "STANDART SAPMA"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const ekleBtn = document.createElement("button")
  ekleBtn.textContent = "Ekle"
  ekleBtn.onclick = sapmaEkle
  ekleBtn.style.width = "33%"
  icerik.appendChild(ekleBtn)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = sapmaHesapla
  sonucBtn.style.width = "33%"
  icerik.appendChild(sonucBtn)

  const geriAlBtn = document.createElement("button")
  geriAlBtn.textContent = "Geri Al"
  geriAlBtn.onclick = sapmaGeriAl
  geriAlBtn.style.width = "33%"
  icerik.appendChild(geriAlBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Sayı eklemek için (+) tuşuna basın."

  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  sayiAdedi = document.createElement("span")
  sayiAdedi.id = "sayiAdedi"
  icerik.appendChild(sayiAdedi)

  const span = document.createElement("span")
  span.style.marginLeft = "5%"
  span.textContent = " "
  icerik.appendChild(span)

  ekleSayi = document.createElement("span")
  ekleSayi.id = "ekleSayi"
  icerik.appendChild(ekleSayi)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "ArrowUp" &&
     event.key !== "ArrowDown" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      sapmaEkle()
      s1.focus()
    }
    if (event.key === "Enter") {
      sapmaHesapla()
    }
    if (event.key === "*") {
      sapmaGeriAl()
    }
  })
}

function sapmaEkle() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value !== ""){
    sayilar[sayac] = Number(s1.value)
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
    
    sayac++
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    s1.value = ""
    s1.focus()
  }
  if (dogrulama == true) {
    dogrulama = false
    sapmaHesapla()
  }
}
  
function sapmaHesapla() {
  if (s1.value === "" && sayac == 0) {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  if (s1.value !== "") {
    dogrulama = true
    sapmaEkle()
  }
  else {
    for (i = 0; i < sayac; i++) {
      islemSonucu += sayilar[i]
    }
    islemSonucu /= sayac
    for (i = 0; i < sayac; i++) {
      sayilar[i] -= islemSonucu 
    }
    for (i = 0; i < sayac; i++) {
      sayilar[i] = Math.pow(sayilar[i], 2)
    }
    islemSonucu = 0
    for (i = 0; i < sayac; i++) {
      islemSonucu += sayilar[i]
    }
    islemSonucu /= sayac
    islemSonucu = Math.sqrt(islemSonucu)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    ekleSayi.textContent += " = " + islemSonucu
  }
  islemSonucu = 0
  sayac = 0
  sayilar = []
  s1.value = ""
  s1.focus()
}

function sapmaGeriAl() {
  if (sayac == 0) {
    sonuc.textContent = "Lütfen en az bir sayı girin!"
    return
  }
  else {
    sayac--
    sayiAdedi.textContent = "Girilen Sayı Adedi: " + sayac
    sayilar.pop()
    yazdir = "Eklenen Sayılar: "
    for (i = 0; i < sayilar.length; i++){
      if (i == 0)
        yazdir += sayilar[i]
      else if (sayilar[i] < 0 && i == 0)
        yazdir += " (" + sayilar[i] + ") "
      else if (sayilar[i] < 0)
        yazdir += " + (" + sayilar[i] + ") "
      else
        yazdir += " + " + sayilar[i]
    }
    ekleSayi.textContent = yazdir
  }
  s1.focus()
}

/////////////////// TRİGONOMETRİ VE LOGARİTMA ///////////////////

// SİNÜS

function sinus() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "SİNÜS"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = sinusHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Açı Derecesi"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      sinusHesapla()
    }
  })
}

function sinusHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Math.sin(Number(s1.value) * Math.PI / 180)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// KOSİNÜS

function kosinus() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "KOSİNÜS"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = kosinusHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Açı Derecesi"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      kosinusHesapla()
    }
  })
}

function kosinusHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Math.cos(Number(s1.value) * Math.PI / 180)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// TANJANT

function tanjant() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "TANJANT"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = tanjantHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Açı Derecesi"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      tanjantHesapla()
    }
  })
}

function tanjantHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Math.tan(Number(s1.value) * Math.PI / 180)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    if (Math.abs(s1.value % 180) === 90) {
      sonuc.textContent = "Tanımsız"
      yuvarlananSonuc.textContent = ""
    }
    else
      yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// KOTANJANT

function kotanjant() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "KOTANJANT"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = kotanjantHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Açı Derecesi"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      kotanjantHesapla()
    }
  })
}

function kotanjantHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Number(s1.value) * Math.PI / 180
    let sinDeger = Math.sin(islemSonucu)
    let cosDeger = Math.cos(islemSonucu)
    if (Math.abs(s1.value % 180) === 0) {
      sonuc.textContent = "Tanımsız"
      yuvarlananSonuc.textContent = ""
    }
    else {
      islemSonucu = cosDeger / sinDeger
      sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
      yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
    }
  }
  s1.value = ""
  s1.focus()
}

// DOĞAL LOGARİTMA

function dogalLogaritma() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "DOĞAL LOGARİTMA (ln)"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = dogalLogaritmaHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Pozitif Sayı Girin"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      dogalLogaritmaHesapla()
    }
  })
}

function dogalLogaritmaHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value < 1) {
    sonuc.textContent = "Tanımsız"
    yuvarlananSonuc.textContent = ""
    s1.value = ""
    s1.focus()
  }
  else {
    islemSonucu = Math.log(s1.value)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// 10 TABANLI LOGARİTMA

function onTabanliLogaritma() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "10 TABANLI LOGARİTMA"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = onTabanliLogaritmaHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Pozitif Sayı Girin"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      onTabanliLogaritmaHesapla()
    }
  })
}

function onTabanliLogaritmaHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value < 1) {
    sonuc.textContent = "Tanımsız"
    yuvarlananSonuc.textContent = ""
    s1.value = ""
    s1.focus()
  }
  else {
    islemSonucu = Math.log10(s1.value)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// 2 TABANLI LOGARİTMA

function ikiTabanliLogaritma() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "2 TABANLI LOGARİTMA"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = ikiTabanliLogaritmaHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Pozitif Sayı Girin"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      ikiTabanliLogaritmaHesapla()
    }
  })
}

function ikiTabanliLogaritmaHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (s1.value < 1) {
    sonuc.textContent = "Tanımsız"
    yuvarlananSonuc.textContent = ""
    s1.value = ""
    s1.focus()
  }
  else {
    islemSonucu = Math.log2(s1.value)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// RADYAN DÖNÜŞÜMÜ

function radyan() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "RADYAN DÖNÜŞÜMÜ"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = radyanHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Derece Girin"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      radyanHesapla()
    }
  })
}

function radyanHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Number(s1.value) * Math.PI / 180
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// DERECE DÖNÜŞÜMÜ

const katsayiGirisiBtn = document.createElement("button")
const bolenGirisiBtn = document.createElement("button")
const sayiGirisiBtn = document.createElement("button")

function derece() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "DERECE DÖNÜŞÜMÜ"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  katsayiGirisiBtn.style.backgroundColor = "lightgray"
  katsayiGirisiBtn.textContent = "Katsayı Girişi"
  katsayiGirisiBtn.onclick = katsayiGirisi
  katsayiGirisiBtn.style.width = "35%"
  icerik.appendChild(katsayiGirisiBtn)

  bolenGirisiBtn.textContent = "Bölen Girişi"
  bolenGirisiBtn.onclick = bolenGirisi
  bolenGirisiBtn.style.width = "32.5%"
  icerik.appendChild(bolenGirisiBtn)

  sayiGirisiBtn.textContent = "Sayı Girişi"
  sayiGirisiBtn.onclick = sayiGirisi
  sayiGirisiBtn.style.width = "32.5%"
  icerik.appendChild(sayiGirisiBtn)

  icerik.appendChild(document.createElement("br"))

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = dereceHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)

  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "π İle Çarpılacak Sayı"
  icerik.appendChild(s1)
  s1.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      dereceHesapla()
    }
  })
}

function katsayiGirisi() {
  katsayiGirisiBtn.style.backgroundColor = "lightgray"
  bolenGirisiBtn.style.backgroundColor = "white"
  sayiGirisiBtn.style.backgroundColor = "white"

  katsayiGirisiKontrol = true
  bolenGirisiKontrol = false
  sayiGirisiKontrol = false

  s1.placeholder = "π İle Çarpılacak Sayı"
  s1.value = ""
  s1.focus()
}

function bolenGirisi() {
  katsayiGirisiBtn.style.backgroundColor = "white"
  bolenGirisiBtn.style.backgroundColor = "lightgray"
  sayiGirisiBtn.style.backgroundColor = "white"

  katsayiGirisiKontrol = false
  bolenGirisiKontrol = true
  sayiGirisiKontrol = false
  
  s1.placeholder = "π İle Bölünecek Sayı"
  s1.value = ""
  s1.focus()
}

function sayiGirisi() {
  katsayiGirisiBtn.style.backgroundColor = "white"
  bolenGirisiBtn.style.backgroundColor = "white"
  sayiGirisiBtn.style.backgroundColor = "lightgray"

  katsayiGirisiKontrol = false
  bolenGirisiKontrol = false
  sayiGirisiKontrol = true
  
  s1.placeholder = "π Sayı Değeri"
  s1.value = ""
  s1.focus()
}

function dereceHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else if (katsayiGirisiKontrol) {
    islemSonucu = 180 * Number(s1.value)
  }
  else if (bolenGirisiKontrol) {
    islemSonucu = 180 / Number(s1.value)
  }
  else if (sayiGirisiKontrol) {
    islemSonucu = Number(s1.value) * 180 / Math.PI
  }
  sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
  yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  if (bolenGirisiKontrol && s1.value == 0) {
    sonuc.textContent = "Tanımsız"
    yuvarlananSonuc.textContent = ""
  }
  s1.value = ""
  s1.focus()
}

/////////////////// ALAN HESAPLAMA ///////////////////

// KARE

function kare() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "KARENİN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = kareHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Kenar Uzunluğu"
  icerik.appendChild(s1)
  s1.focus()

  const formul = document.createElement("span")
  formul.style.margin = "0 5.7px"
  formul.textContent = "^ 2"
  icerik.appendChild(formul)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      kareHesapla()
    }
  })
}

function kareHesapla() {
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    return
  }
  else {
    islemSonucu = Math.pow(Number(s1.value), 2)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// DİKDÖRTGEN

function dikdortgen() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "DİKDÖRTGENİN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = dikdortgenHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Kısa Kenar"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " × "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Uzun Kenar"
  icerik.appendChild(s2)
  s2.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      dikdortgenHesapla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      dikdortgenHesapla()
    }
  })
  s1.focus()
}

function dikdortgenHesapla() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = Number(s1.value) * Number(s2.value)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// DAİRE

function daire() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "DAİRENİN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = daireHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  const formul = document.createElement("span")
  formul.style.margin = "0 5.7px"
  formul.textContent = "π ×"
  icerik.appendChild(formul)

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Yarıçap"
  icerik.appendChild(s1)
  s1.focus()

  const formul1 = document.createElement("span")
  formul1.style.margin = "0 5.7px"
  formul1.textContent = "^ 2"
  icerik.appendChild(formul1)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "Enter") {
      daireHesapla()
    }
  })
}

function daireHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "") {
    sonuc.textContent = "Lütfen bir sayı girin!"
    yuvarlananSonuc.textContent = ""
    return
  }
  else {
    islemSonucu = Math.PI * Math.pow(Number(s1.value), 2)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s1.focus()
}

// ÜÇGEN

function ucgen() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ÜÇGENİN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = ucgenHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Taban Uzunluğu"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " × "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Yükseklik"
  icerik.appendChild(s2)
  s2.focus()

  const formul = document.createElement("span")
  formul.style.margin = "0 5.7px"
  formul.textContent = "÷ 2"
  icerik.appendChild(formul)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      ucgenHesapla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      ucgenHesapla()
    }
  })
  s1.focus()
}

function ucgenHesapla() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = Number(s1.value) * Number(s2.value) / 2
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// PARALELKENAR

function paralelkenar() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "PARALELKENARIN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = paralelkenarHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Taban Uzunluğu"
  icerik.appendChild(s1)
  s1.focus()

  const carpi = document.createElement("span")
  carpi.textContent = " × "
  carpi.style.fontSize = "20px"
  carpi.style.margin = "0 5.7px"
  icerik.appendChild(carpi)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Yükseklik"
  icerik.appendChild(s2)
  s2.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      paralelkenarHesapla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      paralelkenarHesapla()
    }
  })
  s1.focus()
}

function paralelkenarHesapla() {
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = Number(s1.value) * Number(s2.value)
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}

// YAMUK

function yamuk() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "YAMUĞUN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = yamukHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  const formul = document.createElement("span")
  formul.style.margin = "0 5.7px"
  formul.textContent = "("
  icerik.appendChild(formul)

  s1 = document.createElement("input")
  s1.style.width = "20%"
  s1.type = "number"
  s1.placeholder = "Üst Taban Uzunluğu"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " + "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "20%"
  s2.type = "number"
  s2.placeholder = "Alt Taban Uzunluğu"
  icerik.appendChild(s2)
  s2.focus()

  const formul1 = document.createElement("span")
  formul1.style.margin = "0 5.7px"
  formul1.textContent = ")"
  icerik.appendChild(formul1)

  const sembol1 = document.createElement("span")
  sembol1.textContent = " × "
  sembol1.style.fontSize = "20px"
  sembol1.style.margin = "0 5.7px"
  icerik.appendChild(sembol1)

  s3 = document.createElement("input")
  s3.style.width = "20%"
  s3.type = "number"
  s3.placeholder = "Yükseklik"
  icerik.appendChild(s3)
  s3.focus()

  const formul2 = document.createElement("span")
  formul2.style.margin = "0 5.7px"
  formul2.textContent = "÷ 2"
  icerik.appendChild(formul2)

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      yamukHesapla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s3.focus()
    }
    if (event.key === "Enter") {
      yamukHesapla()
    }
  })

  s3.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      yamukHesapla()
    }
  })
  s1.focus()
}

function yamukHesapla() {
  if (s1.value === "" || s2.value === "" || s3.value === "") {
    sonuc.textContent = "Lütfen üç sayıyı da girin!"
    return
  }
  else {
    islemSonucu = (Number(s1.value) + Number(s2.value)) * Number(s3.value) / 2
    sonuc.textContent = islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s3.value = ""
  s1.focus()
}

// ELİPS

function elips() {

  const icerik = document.getElementById("icerik")
  icerik.innerHTML = ""

  const islemAdi = document.createElement("p")
  islemAdi.textContent = "ELİPSİN ALANI"
  islemAdi.style.fontWeight = "bold"
  islemAdi.style.fontSize = "100%"
  islemAdi.style.margin = "1 5px"
  islemAdi.style.textAlign = "center"
  icerik.appendChild(islemAdi)

  const sonucBtn = document.createElement("button")
  sonucBtn.textContent = "Hesapla"
  sonucBtn.onclick = elipsHesapla
  sonucBtn.style.width = "100%"
  icerik.appendChild(sonucBtn)
  icerik.appendChild(document.createElement("br"))

  const formul = document.createElement("span")
  formul.style.margin = "0 5.7px"
  formul.textContent = "π ×"
  icerik.appendChild(formul)

  s1 = document.createElement("input")
  s1.style.width = "30%"
  s1.type = "number"
  s1.placeholder = "Uzun Yarıçap"
  icerik.appendChild(s1)
  s1.focus()

  const sembol = document.createElement("span")
  sembol.textContent = " × "
  sembol.style.fontSize = "20px"
  sembol.style.margin = "0 5.7px"
  icerik.appendChild(sembol)

  s2 = document.createElement("input")
  s2.style.width = "30%"
  s2.type = "number"
  s2.placeholder = "Kısa Yarıçap"
  icerik.appendChild(s2)
  s2.focus()

  const esittir = document.createElement("span")
  esittir.textContent = " = "
  esittir.style.fontSize = "20px"
  esittir.style.margin = "0 5px"
  icerik.appendChild(esittir)

  sonuc = document.createElement("span")
  sonuc.id = "sonuc"
  icerik.appendChild(sonuc)

  icerik.appendChild(document.createElement("br"))

  yuvarlananSonuc = document.createElement("span")
  yuvarlananSonuc.id = "yuvarlananSonuc"
  icerik.appendChild(yuvarlananSonuc)

  s1.addEventListener("keydown", function(event) {
    if (!/^[0-9]$/.test(event.key) &&
     event.key !== "Backspace" &&
     event.key !== "-" &&
     event.key !== "ArrowLeft" &&
     event.key !== "ArrowRight" &&
     event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s2.focus()
    }
    if (event.key === "Enter") {
      elipsHesapla()
    }
  })

  s2.addEventListener("keydown", function(event) {
      if (!/^[0-9]$/.test(event.key) &&
       event.key !== "Backspace" &&
       event.key !== "-" &&
       event.key !== "ArrowLeft" &&
       event.key !== "ArrowRight" &&
       event.key !== "."
  ) {
      event.preventDefault()
    }
    if (event.key === "+" || event.key === " ") {
      s1.focus()
    }
    if (event.key === "Enter") {
      elipsHesapla()
    }
  })
  s1.focus()
}

function elipsHesapla() {
  yuvarlananSonuc.textContent = ""
  if (s1.value === "" || s2.value === "") {
    sonuc.textContent = "Lütfen iki sayıyı da girin!"
    return
  }
  else {
    islemSonucu = Math.PI * Number(s1.value) * Number(s2.value)
    sonuc.textContent = Math.round(islemSonucu * 1000) / 1000
    yuvarlananSonuc.textContent = "Yuvarlanmamış Hali: " + islemSonucu
  }
  s1.value = ""
  s2.value = ""
  s1.focus()
}