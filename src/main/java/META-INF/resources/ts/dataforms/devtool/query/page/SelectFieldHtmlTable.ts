/**
 * @fileOverview {@link SelectFieldHtmlTable}クラスを記述したファイルです。
 */

'use strict';

import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';

/**
 * @class SelectFieldHtmlTable
 *
 * @extends HtmlTable
 */
export class SelectFieldHtmlTable extends EditableHtmlTable {
	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * テーブルにデータを設定します。
	 * @param list テーブルデータ。
	 *
	 * <pre>
	 * テーブルデータを設定し、レコードフィールドのチェックボックスにイベント処理を登録します。
	 * </pre>
	 */
	public override setTableData(list: Record<string, any>[] | null): void {
		super.setTableData(list);
	}

	/**
	 * フィールド選択チェックボックスのイベント処理を行います。
	 * @param ck チェック。
	 */
	public checkAll(ck: boolean): void {
		logger.log("checkAll ck=" + ck);
		if (this.tableData != null) {
			const map: Record<string, boolean> = {};
			for (let i = 0; i < this.tableData.length; i++) {
				logger.log("checkAll i=" + i);
				const selid = "selectFieldList[" + i + "].sel";
				const sel = this.find("#" + this.selectorEscape(selid));
				const fid = "selectFieldList[" + i + "].fieldId";
				const f = this.find("#" + this.selectorEscape(fid));

				const afid = "selectFieldList[" + i + "].alias";
				const af = this.find("#" + this.selectorEscape(afid));
				let id = f.val() as string;
				if ((af.val() as string).length > 0) {
					id = af.val() as string;
				}
				if (map[id] == null) {
					if (ck) {
						sel.val("1");
					} else {
						sel.val("0");
					}
				}
				if (sel.val() == "1") {
					map[id] = true;
				}
			}
		}
	}
}