/**
 * @fileOverview {@link MultiRecordQueryHtmlTable}クラスを記述したファイルです。
 */

'use strict';

import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
import { DaoAndPageGeneratorEditForm } from './DaoAndPageGeneratorEditForm.js';

/**
 * @class MultiRecordQueryHtmlTable
 *
 * @extends EditableHtmlTable
 */
export class MultiRecordQueryHtmlTable extends EditableHtmlTable {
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
	 * 行追加時に呼び出されるメソッドです。
	 * <pre>
	 * 行中のボタンなどにイベント処理を登録します。
	 * </pre>
	 * @param rowid 設定する行のID('tableid[idx]'形式)。
	 */
	public override onAddTr(rowid: string): void {
		super.onAddTr(rowid);
		this.get(rowid + ".fieldButton")!.on("click", (ev: JQuery.ClickEvent) => {
			const form = this.parent as DaoAndPageGeneratorEditForm;
			form.onFieldButton(ev);
		});
	}
}
