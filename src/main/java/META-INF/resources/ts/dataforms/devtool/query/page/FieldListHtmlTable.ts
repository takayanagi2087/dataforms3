/**
 * @fileOverview {@link FieldListHtmlTable}クラスを記述したファイルです。
 */

'use strict';

// import { JsonResponse } from '../../../response/JsonResponse.js';
// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { FieldClassSelectField } from '../../field/FieldClassSelectField.js';
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';

/**
 * @class FieldListHtmlTable
 *
 * @extends EditableHtmlTable
 */
export class FieldListHtmlTable extends EditableHtmlTable {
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
	 * データの設定状況に応じたフィールド制御を行います。
	 * @param data テーブルデータ。
	 */
	public override setTableData(data: Record<string, any>[] | null): void {
		super.setTableData(data);
		for (let i = 0; i < this.getRowCount(); i++) {
			const fld = this.getRowField(i, "funcFieldClassName") as FieldClassSelectField;
			const rfld = this.getRowField(i, "refFieldId");
			if (fld.isRefFieldSelectable()) {
				rfld.lock(false);
			} else {
				rfld.setValue(null);
				rfld.lock(true);
			}
		}
	}
	
	public override onAddTr(rowid: string): void {
		super.onAddTr(rowid);
		logger.log("onAddTr(" + rowid + ")");
	}
}