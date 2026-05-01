import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent }     from './app.component';
import { DemoPageComponent } from './pages/demo-page/demo-page.component';

// ⚙️  Register Stencil web components
import { defineCustomElements } from '@ds/components/loader';
defineCustomElements(window);

@NgModule({
  declarations: [
    AppComponent,
    DemoPageComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
  ],
  // ✅ Required to allow unknown HTML elements (custom elements)
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule {}
