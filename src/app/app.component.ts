import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { IGridStateOptions, IgxGridStateDirective } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
  title = 'igx-grid-reset-state';
  serialize = true;
  gridId = "grid1";
  stateKey = this.gridId + "-state";
  data = [
    {
      id: 1, name: 'name 1', description: 'xxx'
    },
    {
      id: 2, name: 'name 2', description: 'xxx'
    },
    {
      id: 3, name: 'name 3', description: 'xxx'
    }
  ];

  @ViewChild(IgxGridStateDirective, { static: true }) public state: IgxGridStateDirective;

  options: IGridStateOptions = {
    columns: true // 状態の保存・復元の対象機能に true を指定する。今回は列幅と列位置の復元となるため、columns: true とする。
    // 設定の参照: https://jp.infragistics.com/products/ignite-ui-angular/angular/components/grid/state-persistence#%E4%BD%BF%E7%94%A8%E6%96%B9%E6%B3%95
  };

  ngAfterViewInit() {
    // IgxGrid の初期状態を保存する。
    this.saveGridState();
  }

  resetColState() {
    this.restoreGridState();
  }

  saveGridState() {
    const state = this.state.getState(this.serialize);
    // const state = this.state.getState(this.serialize, ['sorting', 'filtering']);
    window.localStorage.setItem(this.stateKey, state as string);
  }

  restoreGridState() {
    const state = window.localStorage.getItem(this.stateKey);
    if (state) {
      this.state.setState(state);
    }
  }
}
