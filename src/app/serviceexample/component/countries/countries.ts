import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Countries } from '../countries';

@Component({
  selector: 'app-countries',
  imports: [DecimalPipe],
  templateUrl: './countries.html',
})

export class CountriesComponent {
  private countriesService = inject(Countries);
  result=toSignal(this.countriesService.getCountries(), {initialValue: []});
}
  