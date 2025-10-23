
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

let peserta = {};

function addMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function processCommand(input) {
  input = input.toLowerCase();
  if (input.startsWith('tambah peserta')) {
    const nama = input.replace('tambah peserta', '').trim();
    if (nama) {
      peserta[nama] = [];
      addMessage('bot', `Peserta '${nama}' telah ditambah.`);
    } else {
      addMessage('bot', 'Sila nyatakan nama peserta.');
    }
  } else if (input.startsWith('markah')) {
    const parts = input.split(' ');
    const nama = parts[1];
    const markahText = input.replace(`markah ${nama}`, '').trim();
    const marks = markahText.split(',').map(m => parseFloat(m)).filter(m => !isNaN(m));
    if (peserta[nama]) {
      peserta[nama] = marks;
      addMessage('bot', `Markah untuk ${nama} disimpan: ${marks.join(', ')}.`);
    } else {
      addMessage('bot', `Peserta ${nama} belum ditambah.`);
    }
  } else if (input.includes('keputusan')) {
    if (Object.keys(peserta).length === 0) {
      addMessage('bot', 'Tiada peserta lagi.');
    } else {
      let output = '📊 *Keputusan Semasa:*\n';
      for (let [nama, marks] of Object.entries(peserta)) {
        if (marks.length > 0) {
          const avg = (marks.reduce((a,b)=>a+b,0) / marks.length).toFixed(2);
          output += `${nama}: Purata ${avg}\n`;
        } else {
          output += `${nama}: Tiada markah\n`;
        }
      }
      addMessage('bot', output);
    }
  } else if (input.includes('reset')) {
    peserta = {};
    addMessage('bot', 'Semua data telah dipadam.');
  } else {
    addMessage('bot', 'Arahan tidak dikenali. Cuba: "Tambah peserta Ali", "Markah Ali 8.5,9,8,8.5", "Tunjuk keputusan", atau "Reset".');
  }
}

sendBtn.addEventListener('click', () => {
  const input = userInput.value.trim();
  if (input) {
    addMessage('user', input);
    processCommand(input);
    userInput.value = '';
  }
});

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

addMessage('bot', 'Selamat datang ke Sistem Penjurian Silat Seni KPM Negeri Perak! Taip arahan seperti "Tambah peserta Ali" untuk mula.');
