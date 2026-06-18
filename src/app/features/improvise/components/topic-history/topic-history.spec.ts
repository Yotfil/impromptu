import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryItemView } from '../../models/history-item-view';
import { TopicHistory } from './topic-history';

describe('TopicHistory', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [TopicHistory] });
  });

  function setup(items: HistoryItemView[]): ComponentFixture<TopicHistory> {
    const fixture = TestBed.createComponent(TopicHistory);
    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();
    return fixture;
  }

  it('muestra el mensaje de vacío cuando no hay items', () => {
    const fixture = setup([]);
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Todavía no has improvisado');
  });

  it('renderiza una fila por cada item con su texto', () => {
    const fixture = setup([
      { id: 1, text: 'Tema A', drawnAt: 1000 },
      { id: 2, text: 'Tema B', drawnAt: 2000 },
    ]);
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('mat-list-item');
    expect(items.length).toBe(2);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Tema A');
  });

  it('emite clear al pulsar el botón de borrar', () => {
    const fixture = setup([{ id: 1, text: 'Tema A', drawnAt: 1000 }]);
    let emitted = false;
    fixture.componentInstance.clear.subscribe(() => (emitted = true));

    const clearBtn = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    clearBtn.click();
    expect(emitted).toBe(true);
  });
});
