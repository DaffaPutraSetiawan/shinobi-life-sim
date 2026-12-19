// Trait karakter. jenis: pribadi | bakat | bekas
export const SIFAT = {
  setia:     { nama: 'Setia', jenis: 'pribadi', ket: 'Trust regu naik lebih cepat.' },
  ambisius:  { nama: 'Ambisius', jenis: 'pribadi', ket: 'Jasa dari misi +20%. Istirahat kurang menenangkan.' },
  pragmatis: { nama: 'Pragmatis', jenis: 'pribadi', ket: 'Stress dari kegagalan berkurang.' },
  kasih:     { nama: 'Berbelas Kasih', jenis: 'pribadi', ket: 'Mudah disukai, tetapi membunuh terasa berat.' },
  pendendam: { nama: 'Pendendam', jenis: 'pribadi', ket: 'Bonus latihan dari Benang Dendam dua kali lipat.' },
  paranoid:  { nama: 'Paranoid', jenis: 'pribadi', ket: 'Cedera misi berkurang. Trust naik lebih lambat.' },
  disiplin:  { nama: 'Disiplin', jenis: 'pribadi', ket: 'Hasil latihan +15%.' },
  nekat:     { nama: 'Nekat', jenis: 'pribadi', ket: 'Peluang misi naik, cedera lebih parah.' },
  chakra:    { nama: 'Cadangan Chakra Besar', jenis: 'bakat', ket: 'Latihan Teknik +30% dan jurus lebih kuat.' },
  jenius:    { nama: 'Jenius Taktis', jenis: 'bakat', ket: 'Semua hasil latihan +15%.' },
  rentan:    { nama: 'Tubuh Rentan', jenis: 'bakat', ket: 'Vitalitas maksimal -20.' },
  darah:     { nama: 'Garis Darah Klan', jenis: 'bakat', ket: 'Bonus klan dua kali lipat.' },
  luka:      { nama: 'Luka Permanen', jenis: 'bekas', ket: 'Tempur dan vitalitas maksimal turun.' },
  retak:     { nama: 'Jalur Chakra Retak', jenis: 'bekas', ket: 'Daya jurus turun 25%.' },
  veteran:   { nama: 'Veteran Perang', jenis: 'bekas', ket: 'Stress dari misi berkurang.' },
};
export const PRIBADI = Object.keys(SIFAT).filter(k => SIFAT[k].jenis === 'pribadi');
