new Vue({
  el: "#app",
  data: {
    newBook: {
      title: "",
      author: "",
      genre: "",
      status: "",
    },
    books: [],
    filterStatus: "",
  },
  created() {
    this.loadBooks();
  },
  computed: {
    filteredBooks() {
      if (!this.filterStatus) {
        return this.books;
      }
      return this.books.filter((book) => book.status === this.filterStatus);
    },
  },
  methods: {
    addBook() {
      // Validasi input
      if (
        !this.newBook.title.trim() ||
        !this.newBook.author.trim() ||
        !this.newBook.status
      ) {
        alert("Silakan isi judul, penulis, dan status.");
        return;
      }

      // Tambahkan buku ke daftar
      this.books.push({ ...this.newBook });

      // Simpan ke localStorage
      this.saveBooks();

      // Reset form input
      this.resetForm();
    },

    removeBook(index) {
      if (confirm("Yakin ingin menghapus buku ini?")) {
        this.books.splice(index, 1);
        this.saveBooks();
      }
    },

    saveBooks() {
      localStorage.setItem("bookWishlist", JSON.stringify(this.books));
    },

    loadBooks() {
      const saved = localStorage.getItem("bookWishlist");
      if (saved) {
        try {
          this.books = JSON.parse(saved);
        } catch (error) {
          console.error("Gagal memuat data:", error);
        }
      }
    },

    resetForm() {
      this.newBook = {
        title: "",
        author: "",
        genre: "",
        status: "",
      };
    },
  },
});
