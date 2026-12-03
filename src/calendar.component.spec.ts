
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { CalendarComponent } from './calendar.component';
import { SupabaseService } from './supabase.service';

describe('CalendarComponent', () => {
    let component: CalendarComponent;

    const supabaseMock = {
        getAllNoteDates: vi.fn().mockResolvedValue([])
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: SupabaseService,
                    useValue: supabaseMock
                }
            ]
        });

        component = TestBed.runInInjectionContext(() => {
            return new CalendarComponent();
        });
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should generate 42 calendar days', () => {
        component.generateCalendar();
        expect(component.calendarDays.length).toBe(42);
    });

    it('should move to the next month', () => {
        component.currentMonth = 0;
        component.currentYear = 2026;
        component.nextMonth();

        expect(component.currentMonth).toBe(1);
        expect(component.currentYear).toBe(2026);
    });

    it('should move to the previous month', () => {
        component.currentMonth = 1;
        component.currentYear = 2026;
        component.previousMonth();

        expect(component.currentMonth).toBe(0);
        expect(component.currentYear).toBe(2026);
    });

    it('should format a date correctly', () => {
        const date = new Date(2026, 0, 5);
        expect(component.formatDate(date)).toBe('2026-01-05');
    });

    it('should emit the selected date', () => {
        const emitSpy = vi.spyOn(component.dateSelected, 'emit');

        component.selectedDate = new Date(2026, 0, 5);
        component.emitSelectedDate();

        expect(emitSpy).toHaveBeenCalledWith('2026-01-05');
    });

    it('should load note dates', async () => {
        supabaseMock.getAllNoteDates.mockResolvedValue([
            '2026-01-05',
            '2026-01-10'
        ]);

        await component.loadNoteDates();

        expect(component.noteDates.has('2026-01-05')).toBe(true);
        expect(component.noteDates.has('2026-01-10')).toBe(true);
    });
});
