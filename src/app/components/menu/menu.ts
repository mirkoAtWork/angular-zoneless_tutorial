import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, input, output, signal } from '@angular/core';


export type OPENED = true | false;

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Menu {
  // inputs
  isMenuVisible = input<OPENED>(true);
  isAccountVisible = input<OPENED>(true);
  // outputs
  menuClick = output<OPENED>();
  accountClick = output<OPENED>();

  public _isMenuOpened = signal<OPENED>(false);
  public _isAccountOpened = signal<OPENED>(false);
  private active = false;

  private cdr = inject(ChangeDetectorRef);

  constructor() {
    console.log('Menu constructor');
    setInterval(() => {
      this.toggleActive();
      console.log('Menu constructor setTimeout, toogle active', this.active);
    }, 5000);
  }
  get statusMessage(): string {
    console.log('statusMessage', this.active);
    return this.active ? 'active' : 'inactive';
  }

  toggleActive() {
    this.active = !this.active;
    // this.cdr.markForCheck()
  }



  onMenuClick() {
    this._isMenuOpened.set(!this._isMenuOpened());
    this.menuClick.emit(this._isMenuOpened());
  }

  onAccountClick() {
    this._isAccountOpened.set(!this._isAccountOpened());
    this.accountClick.emit(this._isAccountOpened());
  }

}
