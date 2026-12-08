/**
 * @fileOverview DbTableListHtmlTableクラスを記述したファイルです。
 */

'use strict';

import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { TableManagementQueryResultForm } from '../page/TableManagementQueryResultForm.js';

/**
 * @class DbTableListHtmlTable
 *
 * @extends HtmlTable
 */
export class DbTableListHtmlTable extends HtmlTable {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * ソートしたリストを取得します。
	 * @return ソート結果リスト。
	 */
	public override getSortedList(): any[] {
		const list = super.getSortedList();
		for (let i = 0; i < list.length; i++) {
			const r = list[i];
			if (r !== undefined) {
				r.rowNo = i + 1;
			}
		}
		return list;
	}

	/**
	 * ソートを行います。
	 * @param col ラベルのエレメント。
	 * @return ソート結果リスト。
	 */
	public override sortTable(col: JQuery<HTMLElement>): void {
		super.sortTable(col);
		const form = this.parent as TableManagementQueryResultForm;
		form.setTableEventHandler();
	}
}
