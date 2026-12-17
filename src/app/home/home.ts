import { AfterViewInit, ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IGridStateOptions, IgxColumnComponent, IgxGridStateDirective } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent, IgxGridStateDirective],
})
export class Home implements AfterViewInit {
  private readonly state = viewChild.required(IgxGridStateDirective);

  private readonly serialize = true;
  private readonly stateKey = 'grid1-state';

  protected readonly data = signal([
    { id: 1, name: 'name 1', description: 'xxx' },
    { id: 2, name: 'name 2', description: 'xxx' },
    { id: 3, name: 'name 3', description: 'xxx' },
  ]);

  // 状態の保存・復元の対象機能に true を指定する。今回は列幅と列位置の復元なので columns: true
  protected readonly options: IGridStateOptions = {
    columns: true,
  };

  public ngAfterViewInit(): void {
    // IgxGrid の初期状態を保存する
    this.saveGridState();
  }

  protected resetColState(): void {
    this.restoreGridState();
  }

  private saveGridState(): void {
    const state = this.state().getState(this.serialize);
    window.localStorage.setItem(this.stateKey, state as string);
  }

  private restoreGridState(): void {
    const state = window.localStorage.getItem(this.stateKey);
    if (state) {
      this.state().setState(state);
    }
  }
}
