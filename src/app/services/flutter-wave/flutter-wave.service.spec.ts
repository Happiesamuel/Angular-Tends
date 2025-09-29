import { TestBed } from '@angular/core/testing';

import { FlutterWaveService } from './flutter-wave.service';

describe('FlutterWaveService', () => {
  let service: FlutterWaveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlutterWaveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
