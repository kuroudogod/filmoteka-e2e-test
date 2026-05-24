<template>
  <div class="movies">
    <h1>Список фильмов</h1>
    <div class="movies-grid">
      <div v-for="movie in movies" :key="movie.id" class="movie-card">
        <router-link :to="'/movies/' + encodeURIComponent(movie.title)">
          <img :src="movie.image" :alt="movie.title" />
          <h3>{{ movie.title }} ({{ movie.year }})</h3>
        </router-link>
        <p>{{ movie.genre }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import poster1 from '@/assets/taxi.jpg'
import poster2 from '@/assets/lucy.jpg'
import poster3 from '@/assets/ironman.jpg'
import poster4 from '@/assets/edgeoftomorrow.jpg'
import poster5 from '@/assets/shrek.jpg'
import poster6 from '@/assets/titanic.jpg'

const movies = [
  { id: 1, title: 'Такси', year: 1998, genre: 'Комедия', image: poster1 },
  { id: 2, title: 'Люси', year: 2014, genre: 'Фантастика', image: poster2 },
  { id: 3, title: 'Железный человек', year: 2008, genre: 'Фантастика', image: poster3 },
  { id: 4, title: 'Грань будущего', year: 2014, genre: 'Фантастика', image: poster4 },
  { id: 5, title: 'Шрек', year: 2001, genre: 'Мультфильм', image: poster5 },
  { id: 6, title: 'Титаник', year: 1997, genre: 'Драма', image: poster6 }
]
</script>

<style scoped>
.movies {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.movie-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  transition: transform 0.2s;
}

.movie-card:hover {
  transform: scale(1.05);
}

.movie-card img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  border-radius: 5px;
}

h3 {
  font-size: 16px;
  margin: 10px 0 5px;
}

p {
  color: #666;
}

a {
  text-decoration: none;
  color: inherit;
}
</style>