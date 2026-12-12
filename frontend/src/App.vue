<template>
  <!-- LOGIN -->
  <div v-if="page === 'login'" class="login-container">
    <div class="login-card">
      <h1>STUDENT<span>DATA</span></h1>
      <p class="login-subtitle">Student Personal Data</p>

      <form @submit.prevent="login">
        <div class="form-group">
          <label for="role">Masuk Sebagai</label>
          <select id="role" v-model="role" required>
            <option value="">Pilih Role</option>
            <option value="mahasiswa">Mahasiswa</option>
            <option value="dosen">Dosen</option>
          </select>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Masukkan email"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Masukkan password"
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      <p class="login-note">
        Aplikasi Pengelolaan Data Mahasiswa
      </p>
    </div>
  </div>

  <!-- DASHBOARD MAHASISWA -->
  <div v-else-if="page === 'mahasiswa'" class="login-container">
    <div class="login-card">
      <div class="login-icon">🎓</div>

      <h1>Dashboard Mahasiswa</h1>

      <p class="subtitle">
        Selamat datang di Student Personal Data
      </p>

      <div class="form-heading">
        <h2>Formulir Data Mahasiswa</h2>
        <p>Silakan lengkapi informasi berikut dengan benar.</p>
      </div>

      <form @submit.prevent="saveStudent">
        <div class="form-section">
          <h3>Informasi Pribadi</h3>

          <label for="nama">Nama Lengkap</label>
          <input id="nama" v-model="student.nama" type="text"
            placeholder="Masukkan nama lengkap" required />

          <label for="nim">NIM</label>
          <input id="nim" v-model="student.nim" type="text"
            placeholder="Masukkan NIM" required />

          <label for="tanggal">Tanggal Lahir</label>
          <input id="tanggal" v-model="student.tanggal" type="date" required />

          <label for="alamat">Alamat</label>
          <input id="alamat" v-model="student.alamat" type="text"
            placeholder="Masukkan alamat" required />

          <label for="hp">Nomor HP</label>
          <input id="hp" v-model="student.hp" type="tel"
            placeholder="Masukkan nomor HP" required />

          <label for="emailMahasiswa">Email Aktif</label>
          <input id="emailMahasiswa" v-model="student.email" type="email"
            placeholder="Masukkan email aktif" required />

          <label for="orangTua">Nama Orang Tua</label>
          <input id="orangTua" v-model="student.orangTua" type="text"
            placeholder="Masukkan nama orang tua" required />
        </div>

        <div class="form-section">
          <h3>Informasi Akademik</h3>

          <label for="jurusan">Jurusan</label>
          <input id="jurusan" v-model="student.jurusan" type="text"
            placeholder="Masukkan jurusan" required />
        </div>

        <button type="submit">
          {{ editingNim ? 'Perbarui Data' : 'Simpan Data' }}
        </button>
      </form>

      <button type="button" @click="logout">Keluar</button>

      <p class="footer-text">Student Personal Data © 2026</p>
    </div>
  </div>

  <!-- DASHBOARD DOSEN -->
  <div v-else-if="page === 'dosen'" class="login-container">
    <div class="login-card dosen-card">
      <div class="login-icon">👩‍🏫</div>

      <h1>Dashboard Dosen</h1>

      <p class="subtitle">Pengelolaan Data Mahasiswa</p>

      <div class="dashboard-info">
        <h2>Selamat Datang!</h2>
        <p>
          Kelola, cari, edit, dan hapus data mahasiswa
          melalui halaman ini.
        </p>
      </div>

      <div class="search-section">
        <label for="cariMahasiswa">Cari Mahasiswa</label>
        <input
          id="cariMahasiswa"
          v-model="search"
          type="text"
          placeholder="Masukkan nama atau NIM mahasiswa..."
        />
      </div>

      <div class="student-list">
        <h2>Daftar Mahasiswa</h2>

        <div v-if="filteredStudents.length === 0">
          <p class="empty-data">
            Tidak ada data mahasiswa yang ditemukan.
          </p>
        </div>

        <div
          v-for="item in filteredStudents"
          :key="item.nim"
          class="student-item"
        >
          <h3>{{ item.nama }}</h3>
          <p><strong>NIM:</strong> {{ item.nim }}</p>
          <p><strong>Jurusan:</strong> {{ item.jurusan }}</p>
          <p><strong>Email:</strong> {{ item.email }}</p>

          <button type="button" @click="editStudent(item)">
            Edit
          </button>

          <button type="button" @click="deleteStudent(item.nim)">
            Hapus
          </button>
        </div>
      </div>

      <button type="button" @click="logout">Keluar</button>

      <p class="footer-text">Student Personal Data © 2026</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const page = ref('login')
const role = ref('')
const email = ref('')
const password = ref('')
const search = ref('')
const editingNim = ref('')

const student = reactive({
  nama: '',
  nim: '',
  tanggal: '',
  alamat: '',
  hp: '',
  email: '',
  orangTua: '',
  jurusan: ''
})

// Data contoh untuk pengujian
const students = ref([
  {
    nama: 'Andi Saputra',
    nim: '202569040099',
    tanggal: '2005-05-12',
    alamat: 'Jl. Melati No. 15, Pasuruan',
    hp: '080000000099',
    email: 'andi.contoh@example.com',
    orangTua: 'Budi Santoso',
    jurusan: 'Teknik Informatika'
  }
])

const filteredStudents = computed(() => {
  const keyword = search.value.toLowerCase()

  return students.value.filter(item =>
    item.nama.toLowerCase().includes(keyword) ||
    item.nim.toLowerCase().includes(keyword)
  )
})

function login() {
  if (!role.value || !email.value || !password.value) {
    alert('Silakan lengkapi semua data!')
    return
  }

  page.value = role.value
}

function saveStudent() {
  if (editingNim.value) {
    const index = students.value.findIndex(
      item => item.nim === editingNim.value
    )

    if (index !== -1) {
      students.value[index] = { ...student }
    }

    editingNim.value = ''
    alert('Data mahasiswa berhasil diperbarui!')
    page.value = 'dosen'
    return
  }

  const alreadyExists = students.value.some(
    item => item.nim === student.nim
  )

  if (alreadyExists) {
    alert('NIM tersebut sudah terdaftar!')
    return
  }

  students.value.push({ ...student })
  alert('Data mahasiswa berhasil ditambahkan!')
  resetForm()
}

function editStudent(item) {
  Object.assign(student, item)
  editingNim.value = item.nim
  page.value = 'mahasiswa'
}

function deleteStudent(nim) {
  const confirmed = confirm('Yakin ingin menghapus data mahasiswa ini?')

  if (!confirmed) return

  students.value = students.value.filter(
    item => item.nim !== nim
  )

  alert('Data mahasiswa berhasil dihapus!')
}

function resetForm() {
  Object.assign(student, {
    nama: '',
    nim: '',
    tanggal: '',
    alamat: '',
    hp: '',
    email: '',
    orangTua: '',
    jurusan: ''
  })
}

function logout() {
  page.value = 'login'
  role.value = ''
  email.value = ''
  password.value = ''
  search.value = ''
  editingNim.value = ''
  resetForm()
}
</script>