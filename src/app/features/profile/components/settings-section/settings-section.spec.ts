import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SettingsSection } from './settings-section';

/** Anfitrión de prueba: proyecta un control dentro de la sección. */
@Component({
  imports: [SettingsSection],
  template: `
    <app-settings-section [title]="'Idioma'" [hint]="'Elige tu idioma'">
      <button type="button">control</button>
    </app-settings-section>
  `,
})
class Host {}

describe('SettingsSection', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [Host] });
  });

  it('pinta título, hint y el control proyectado', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('.section__title')?.textContent).toContain('Idioma');
    expect(host.querySelector('.section__hint')?.textContent).toContain('Elige tu idioma');
    expect(host.querySelector('.section__control button')).toBeTruthy();
  });

  it('omite el hint cuando no se proporciona', () => {
    @Component({
      imports: [SettingsSection],
      template: `<app-settings-section [title]="'Tema'" />`,
    })
    class SinHint {}

    const fixture = TestBed.createComponent(SinHint);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.section__hint')).toBeNull();
  });
});
