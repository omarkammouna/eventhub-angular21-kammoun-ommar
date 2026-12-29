import { Component, computed, signal } from '@angular/core';

import { EventCard } from '../event-card/event-card';
import { EventItem, EVENTS, favorites } from '../events';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  categories = ['All', 'Workshop', 'Talk', 'Sport', 'Meetup'];

  events = signal<EventItem[]>(EVENTS);
  selectedCategory = signal('All');
  favorites = favorites;

  filteredEvents = computed(() =>
    this.events().filter(
      (event) => this.selectedCategory() === 'All' || event.category === this.selectedCategory(),
    ),
  );

  toggleFavorite(id: number) {
    if (this.favorites().includes(id)) {
      this.favorites.update((ids) => ids.filter((favoriteId) => favoriteId !== id));
    } else {
      this.favorites.update((ids) => [...ids, id]);
    }
  }
}
