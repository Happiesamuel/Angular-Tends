import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserMobileSidebarComponent } from './user-mobile-sidebar.component';

describe('UserMobileSidebarComponent', () => {
  let component: UserMobileSidebarComponent;
  let fixture: ComponentFixture<UserMobileSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserMobileSidebarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserMobileSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
