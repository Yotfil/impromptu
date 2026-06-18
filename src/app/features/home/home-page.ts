import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';
import { TranslationKey } from '@core/i18n/translations';
import { ExerciseCard } from './components/exercise-card/exercise-card';
import { PracticeCard } from './components/practice-card/practice-card';
import { StatCard } from './components/stat-card/stat-card';
import { StreakGauge } from './components/streak-gauge/streak-gauge';
import { WeekDots } from './components/week-dots/week-dots';
import { StreakService } from './services/streak.service';

/** Configuración de una tarjeta del grid de ejercicios destacados. */
interface FeaturedExercise {
  readonly titleKey: TranslationKey;
  readonly icon: string;
  readonly link: string;
  readonly available: boolean;
}

/**
 * Página principal (dashboard). Componente CONTENEDOR: inyecta `StreakService`,
 * deriva las métricas para la vista y compone los componentes de presentación.
 *
 * Sigue el patrón en "Z" del brief: la racha y las métricas a la izquierda; el
 * foco (tarjeta de práctica) y los ejercicios a la derecha.
 */
@Component({
  selector: 'app-home-page',
  imports: [StreakGauge, WeekDots, StatCard, PracticeCard, ExerciseCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly i18n = inject(TranslationService);
  private readonly streak = inject(StreakService);

  /** Datos de racha reales, derivados del historial (computed signal). */
  protected readonly data = this.streak.data;

  /** Índice de hoy (0=lunes … 6=domingo) para resaltar el punto del día. */
  protected readonly todayIndex = (new Date().getDay() + 6) % 7;

  /** Días practicados esta semana. */
  protected readonly weekDoneCount = computed(() => this.data().week.filter(Boolean).length);

  /** Progreso 0..1 que llena el arco del medidor. */
  protected readonly weekProgress = computed(() => this.weekDoneCount() / 7);

  /** Unidad del medidor: singular/plural según la racha actual. */
  protected readonly streakUnit = computed(() =>
    this.data().current === 1
      ? this.i18n.t('home.streak.dayUnit')
      : this.i18n.t('home.streak.daysUnit'),
  );

  /** Mensaje del día (refuerzo positivo o aversión a la pérdida). */
  protected readonly todayMessage = computed(() =>
    this.data().practicedToday
      ? this.i18n.t('home.streak.todayDone')
      : this.i18n.t('home.streak.todayPending'),
  );

  /** Catálogo del grid. Hoy solo "Improvisa" está disponible; el resto es hoja de ruta. */
  protected readonly featured: readonly FeaturedExercise[] = [
    { titleKey: 'improvise.title', icon: 'forum', link: '/improvise', available: true },
    { titleKey: 'home.featured.breathing', icon: 'air', link: '', available: false },
    { titleKey: 'home.featured.body', icon: 'accessibility_new', link: '', available: false },
    { titleKey: 'home.featured.fear', icon: 'self_improvement', link: '', available: false },
    {
      titleKey: 'home.featured.structure',
      icon: 'format_list_numbered',
      link: '',
      available: false,
    },
  ];
}
