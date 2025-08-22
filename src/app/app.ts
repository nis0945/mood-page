import { NgStyle } from "@angular/common";
import { Component, signal } from "@angular/core";

@Component({
  selector: "mood-root",
  imports: [NgStyle],
  template: `
    <main [ngStyle]="{ 'background-color': color() }">
      <button
        (click)="onClick()"
        (mousedown)="onDown()"
        (mouseup)="onUp()"
        (mouseleave)="onUp()"
      >
        Vibe~
      </button>
    </main>
  `,
  styles: [
    `
      main {
        display: flex;
        height: 100%;
        justify-content: center;
        align-items: center;
      }

      button {
        letter-spacing: 0.5rem;
        padding: 1em 1.5em;
        border: none;
        border-radius: 0.5em;
        background-color: transparent;
        transition: all ease-in-out 100ms;
      }
      button:hover {
        background-color: #00000017;
      }
      button:active {
        background-color: #00000017;
      }
    `,
  ],
})
export class App {
  private _updateInterval?: any;

  public color = signal<string>("");

  public onClick() {
    this.color.set(`#${Math.floor(Math.random() * 1000000)}`);
  }

  public onDown() {
    this._updateInterval = setInterval(() => {
      this.onClick();
    }, 100);
  }

  public onUp() {
    if (this._updateInterval) clearInterval(this._updateInterval);
  }
}
