import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';
import { favorites } from './events';

describe('EventHub', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    async function click(text: string) {
      const buttons = Array.from(page.querySelectorAll('button'));
      buttons.find((button) => button.textContent?.trim() === text)!.click();
      await fixture.whenStable();
    }
    return { page, click };
  }

  beforeEach(() => favorites.set([]));

  it('should display all the events', async () => {
    const { page } = await open('/');
    expect(page.querySelectorAll('app-event-card').length).toBe(6);
  });

  it('should filter the events by category', async () => {
    const { page, click } = await open('/events');
    await click('Talk');
    expect(page.querySelectorAll('app-event-card').length).toBe(2);
    await click('Meetup');
    expect(page.textContent).toContain('No events available');
  });

  it('should add and remove a favorite', async () => {
    const { page, click } = await open('/events');
    await click('Add to favorites');
    expect(page.querySelector('.count')?.textContent).toBe('Favorites: 1');
    await click('Remove from favorites');
    expect(page.querySelector('.count')?.textContent).toBe('Favorites: 0');
  });

  it.each([
    ['/events/5', 'Football Tournament'],
    ['/events/999', 'Event not found'],
    ['/about', 'About'],
    ['/unknown', 'Page not found'],
  ])('should open %s', async (url, title) => {
    const { page } = await open(url);
    expect(page.querySelector('h1')?.textContent).toBe(title);
  });
});
