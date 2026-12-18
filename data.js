const nama = "faiz ezzati";
let usia = 20;

let biodata = document.getElementById('biodata');

function generateBioadata() {
  let generasi;
  console.log(`nama saya adalah ${nama} dan usia saya adalah ${usia} tahun`);

  if (usia >= 20 && usia < 40) {
    generasi = "generasi dewasa";
  } else if (usia < 20 && usia > 12) {
    generasi = "generasi remaja";
  } else if (usia <= 12) {
    generasi = "generasi anak-anak";
  } else {
    generasi = "generasi tua";
  }
  return biodata.innerHTML = generasi;
}

generateBioadata();