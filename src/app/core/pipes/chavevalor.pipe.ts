import { Pipe, PipeTransform } from '@angular/core';
import { KeyValue } from '@angular/common';

@Pipe({
  name: 'chaveValor',
  standalone: true
})
export class ChaveValorPipe implements PipeTransform {
  transform(key: string | undefined | null, items?: KeyValue<string, string>[], fallback: string = ''): string {
    if (!key) return fallback;
    if (!items || items.length === 0) return fallback || key;
    const found = items.find(i => i.key === key);
    return found ? found.value : (fallback || key);
  }
}
