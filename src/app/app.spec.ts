import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { BookNavService } from './services/book-nav.service';
import { PortfolioDataService } from './services/portfolio-data.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // App เหลือแค่ router-outlet — ชื่อเจ้าของอยู่ในหน้า Book (lazy) จึงต้อง navigate เข้า route '' ก่อน
  it('should render the portfolio owner name on the home route', async () => {
    const harness = await RouterTestingHarness.create('/');
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.textContent).toContain('Tanonchai Promsiri');
  });

  it('leaves arrow keys available for editing contact fields', async () => {
    const harness = await RouterTestingHarness.create('/');
    await harness.fixture.whenStable();
    const input =
      harness.routeNativeElement!.querySelector<HTMLInputElement>('input[name="name"]')!;
    const event = new KeyboardEvent('keydown', {
      key: 'ArrowLeft',
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('exposes the current desktop chapter to assistive technology', async () => {
    const harness = await RouterTestingHarness.create('/');
    const nav = TestBed.inject(BookNavService);
    await harness.fixture.whenStable();
    nav.active.set(nav.indexOf('loadout'));
    harness.fixture.detectChanges();
    const current = harness.routeNativeElement!.querySelector(
      'nav[aria-label="Chapters"] [aria-current="location"]',
    );
    expect(current?.textContent).toContain('Loadout');
  });

  it('keeps all chapters available in the mobile selector', async () => {
    const harness = await RouterTestingHarness.create('/');
    harness.fixture.detectChanges();
    const selector = harness.routeNativeElement!.querySelector<HTMLSelectElement>(
      'select[aria-label="Choose chapter"]',
    );
    expect(selector).not.toBeNull();
    expect(Array.from(selector!.options, (option) => option.textContent?.trim())).toEqual([
      '00 — Cover',
      '01 — Profile',
      '02 — Loadout',
      '03 — Quests',
      '04 — Journey',
      '05 — Education',
      '06 — Services',
      '07 — Contact',
    ]);
  });

  it('renumbers chapter choices when optional content is absent', async () => {
    const data = TestBed.inject(PortfolioDataService);
    data.projects.set([]);
    data.services.set([]);
    const harness = await RouterTestingHarness.create('/');
    harness.fixture.detectChanges();
    const selector = harness.routeNativeElement!.querySelector<HTMLSelectElement>(
      'select[aria-label="Choose chapter"]',
    )!;
    expect(Array.from(selector.options, (option) => option.textContent?.trim())).toEqual([
      '00 — Cover',
      '01 — Profile',
      '02 — Loadout',
      '03 — Journey',
      '04 — Education',
      '05 — Contact',
    ]);
  });

  it('renders the three qualifications and omits unprovided vocational metadata', async () => {
    const harness = await RouterTestingHarness.create('/');
    const cards = harness.routeNativeElement!.querySelectorAll('app-education article');
    expect(cards.length).toBe(3);
    expect(cards[0].textContent).toContain('Bachelor of Business Administration (B.B.A.)');
    expect(cards[0].textContent).toContain('Sripatum University, Chonburi Campus');
    expect(cards[0].textContent).toContain('School of Information Technology');
    expect(cards[0].textContent).toContain('Business Computer');
    expect(cards[0].textContent).toContain('2012');
    expect(cards[0].textContent).toContain('2.8');
    expect(cards[1].textContent).toContain('Higher Vocational Certificate');
    expect(cards[1].textContent).toContain('Information for Communication');
    expect(cards[1].textContent).toContain('Eastern Technological College (E.TECH)');
    expect(cards[1].textContent).toContain('2010');
    expect(cards[1].textContent).toContain('3.7');
    expect(cards[2].textContent).toContain('Vocational Certificate');
    expect(cards[2].textContent).toContain('Business Computer');
    expect(cards[2].textContent).toContain('Eastern Technological College (E.TECH)');
    expect(cards[2].textContent).not.toMatch(/GPA|Graduated|Unknown|20\d{2}/);
    expect(Array.from(cards[2].querySelectorAll('dd'), (item) => item.textContent.trim()))
      .toEqual(['Business Computer']);
  });

  it('keeps Education navigation and section order consistent across all chapter controls', async () => {
    const harness = await RouterTestingHarness.create('/');
    const root = harness.routeNativeElement!;
    const nav = TestBed.inject(BookNavService);
    const educationIndex = nav.indexOf('education');
    const sections = Array.from(root.querySelectorAll('[data-section]'));
    expect(sections[educationIndex - 1].tagName).toBe('APP-EXPERIENCE');
    expect(sections[educationIndex].tagName).toBe('APP-EDUCATION');
    expect(sections[educationIndex + 1].tagName).toBe('APP-SERVICES-SECTION');
    const navigate = vi.fn();
    nav.attachNavigator(navigate);
    for (const container of ['[aria-label="Book contents"]', 'nav[aria-label="Chapters"]', 'nav[aria-label="Chapter rail"]']) {
      const button = Array.from(root.querySelectorAll<HTMLButtonElement>(`${container} button`))
        .find((item) => item.textContent?.includes('Education') || item.getAttribute('aria-label') === 'Education')!;
      button.click();
      expect(navigate).toHaveBeenLastCalledWith(educationIndex);
    }
    const selector = root.querySelector<HTMLSelectElement>('#chapter-select')!;
    selector.value = String(educationIndex);
    selector.dispatchEvent(new Event('change'));
    expect(navigate).toHaveBeenLastCalledWith(educationIndex);
    nav.active.set(educationIndex);
    harness.fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('[aria-label="Next chapter"]')!.click();
    expect(navigate).toHaveBeenLastCalledWith(nav.indexOf('services'));
    root.querySelector<HTMLButtonElement>('[aria-label="Previous chapter"]')!.click();
    expect(navigate).toHaveBeenLastCalledWith(nav.indexOf('journey'));
  });

  it('hides Education everywhere and renumbers following chapters when no education is supplied', async () => {
    TestBed.inject(PortfolioDataService).education.set([]);
    const harness = await RouterTestingHarness.create('/');
    const root = harness.routeNativeElement!;
    const nav = TestBed.inject(BookNavService);
    expect(root.querySelector('app-education')).toBeNull();
    expect(root.textContent).not.toContain('Education');
    expect(nav.indexOf('education')).toBe(-1);
    expect(nav.numberOf('services')).toBe('05');
    expect(nav.numberOf('contact')).toBe('06');
    expect(root.querySelectorAll('[data-section]').length).toBe(nav.total());
  });
});
