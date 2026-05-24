<template>
  <div class="movie-detail">
    <router-link to="/movies">← Назад</router-link>
    
    <div v-if="movie" class="content">
      <img :src="movie.image" :alt="movie.title" />
      <div class="info">
        <h1>{{ movie.title }} ({{ movie.year }})</h1>
        <p class="genre">{{ movie.genre }}</p>
        <p class="rating">⭐ {{ movie.rating }}/10</p>
        <p class="director">Режиссёр: {{ movie.director }}</p>
        <p class="description">{{ movie.description }}</p>
      </div>
    </div>
    
    <div v-else class="not-found">
      <h2>Фильм не найден</h2>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import poster1 from '@/assets/taxi.jpg'
import poster2 from '@/assets/lucy.jpg'
import poster3 from '@/assets/ironman.jpg'
import poster4 from '@/assets/edgeoftomorrow.jpg'
import poster5 from '@/assets/shrek.jpg'
import poster6 from '@/assets/titanic.jpg'

const route = useRoute()
const title = computed(() => decodeURIComponent(route.params.title))

const movies = {
  'Такси': {
    title: 'Такси', year: 1998, genre: 'Комедия', rating: 7.9,
    director: 'Жерар Пирес',
    description: 'Марсельский доставщик пиццы Даниэль без ума от скорости. Он увольняется и становится таксистом, модифицировав свой Peugeot 406 в суперкар. За превышение скорости его ловит полицейский Эмильен. В обмен на права Даниэль помогает ему ловить банду грабителей.',
    image: poster1
  },
  'Люси': {
    title: 'Люси', year: 2014, genre: 'Фантастика', rating: 7.3,
    director: 'Люк Бессон',
    description: 'Девушка Люси попадает в переделку с наркотиками. Пакетик с веществом в её животе рвётся, и наркотик даёт ей доступ к 100% возможностей мозга. С каждым процентом она получает всё более невероятные способности.',
    image: poster2
  },
  'Железный человек': {
    title: 'Железный человек', year: 2008, genre: 'Фантастика', rating: 8.1,
    director: 'Джон Фавро',
    description: 'Миллиардер Тони Старк попадает в плен в Афганистане. Чтобы выбраться, он создаёт высокотехнологичный костюм. Вернувшись домой, он улучшает костюм и становится Железным человеком.',
    image: poster3
  },
  'Грань будущего': {
    title: 'Грань будущего', year: 2014, genre: 'Фантастика', rating: 8.2,
    director: 'Даг Лайман',
    description: 'Земля воюет с инопланетянами. Майор Кейдж умирает в первом бою, но просыпается снова и снова — он застрял во временной петле. С каждым разом он становится сильнее и ближе к победе.',
    image: poster4
  },
  'Шрек': {
    title: 'Шрек', year: 2001, genre: 'Мультфильм', rating: 8.3,
    director: 'Эндрю Адамсон',
    description: 'Огр Шрек живёт один на болоте, пока лорд Фаркуад не изгоняет всех сказочных существ на его землю. Чтобы вернуть болото, Шрек должен спасти принцессу Фиону из башни дракона.',
    image: poster5
  },
  'Титаник': {
    title: 'Титаник', year: 1997, genre: 'Драма', rating: 8.9,
    director: 'Джеймс Кэмерон',
    description: 'Бедный художник Джек и богатая Роза встречаются на борту "Титаника" — самого большого корабля в мире. Их любовь вспыхивает мгновенно, но судьба приготовила страшное испытание — корабль столкнётся с айсбергом.',
    image: poster6
  }
}

const movie = computed(() => movies[title.value] || null)
</script>

<style scoped>
.movie-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.back {
  color: #42b983;
  text-decoration: none;
  font-size: 18px;
  display: block;
  margin-bottom: 20px;
}

.content {
  display: flex;
  gap: 30px;
  align-items: flex-start;
  justify-content: center;
}

.content img {
  width: 300px;
  height: 450px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.info {
  flex: 1;
}

.genre {
  color: #42b983;
  font-weight: bold;
  font-size: 18px;
}

.rating {
  font-size: 20px;
}

.description {
  line-height: 1.6;
  color: #555;
}

.not-found {
  text-align: center;
  padding: 50px;
}
</style>