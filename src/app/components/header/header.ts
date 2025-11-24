import { Component, input, linkedSignal } from '@angular/core';
import { Menu, OPENED } from '../menu/menu';

@Component({
  selector: 'app-header',
  imports: [Menu],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  title = input<string>('');
  subtitle = input<string>('');


  titleLinked = linkedSignal({
    source: this.title,
    computation: (newOptions, previous) => {
      // If the newOptions contain the previously selected option, preserve that selection.
      // Otherwise, default to the first option.
      return (
        (newOptions != previous?.value) ? newOptions : previous?.value
      )
    }
  });

  constructor() {
    console.log('Header constructor');
  }

  onMenuClick(opened: OPENED) {
    this.titleLinked.set('Menu' + (opened ? ' opened' : ' closed'));
  }

  onAccountClick(opened: OPENED) { }

}

